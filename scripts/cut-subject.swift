// Cuts the main subject out of a photo with the Mac's own Vision framework (macOS 14 or later).
// usage: swift scripts/cut-subject.swift photo.jpg out.png [photo2.jpg out2.png ...]
import CoreImage
import Foundation
import ImageIO
import UniformTypeIdentifiers
import Vision

let args = Array(CommandLine.arguments.dropFirst())
let context = CIContext()
var failed = false

for i in stride(from: 0, to: args.count - 1, by: 2) {
  autoreleasepool {
    let output = URL(fileURLWithPath: args[i + 1])
    guard let image = CIImage(contentsOf: URL(fileURLWithPath: args[i]), options: [.applyOrientationProperty: true]) else {
      print("cannot open \(args[i])"); failed = true; return
    }
    let handler = VNImageRequestHandler(ciImage: image)
    let request = VNGenerateForegroundInstanceMaskRequest()
    do {
      try handler.perform([request])
      guard let found = request.results?.first else { print("no clear subject in \(args[i])"); failed = true; return }
      let buffer = try found.generateMaskedImage(ofInstances: found.allInstances, from: handler, croppedToInstancesExtent: true)
      let cut = CIImage(cvPixelBuffer: buffer)
      guard let bitmap = context.createCGImage(cut, from: cut.extent),
            let file = CGImageDestinationCreateWithURL(output as CFURL, UTType.png.identifier as CFString, 1, nil) else {
        print("cannot write \(output.path)"); failed = true; return
      }
      CGImageDestinationAddImage(file, bitmap, nil)
      if !CGImageDestinationFinalize(file) { print("cannot write \(output.path)"); failed = true }
    } catch { print("\(args[i]): \(error.localizedDescription)"); failed = true }
  }
}
exit(failed ? 1 : 0)
