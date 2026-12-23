/** A minimal ZIP writer: files are stored, not compressed, with a fixed date, so the same input always gives the same bytes. */
const TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (const b of bytes) c = TABLE[(c ^ b) & 0xff]! ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function zip(files: { path: string; text: string }[]): Buffer {
  const DOS_DATE = ((2026 - 1980) << 9) | (12 << 5) | 24;
  const UTF8_NAMES = 0x0800;
  const local: Buffer[] = [];
  const central: Buffer[] = [];
  let offset = 0;

  for (const f of files) {
    const name = Buffer.from(f.path, 'utf-8');
    const data = Buffer.from(f.text, 'utf-8');
    // Shared by both headers: version, flags, method, time, date, crc, sizes, name length, extra length.
    const meta = Buffer.alloc(26);
    meta.writeUInt16LE(20, 0);
    meta.writeUInt16LE(UTF8_NAMES, 2);
    meta.writeUInt16LE(DOS_DATE, 8);
    meta.writeUInt32LE(crc32(data), 10);
    meta.writeUInt32LE(data.length, 14);
    meta.writeUInt32LE(data.length, 18);
    meta.writeUInt16LE(name.length, 22);

    const head = Buffer.from([0x50, 0x4b, 0x03, 0x04]);
    local.push(head, meta, name, data);

    const tail = Buffer.alloc(14);
    tail.writeUInt32LE((0o100644 << 16) >>> 0, 6);
    tail.writeUInt32LE(offset, 10);
    central.push(Buffer.from([0x50, 0x4b, 0x01, 0x02, 20, 3]), meta, tail, name);
    offset += 30 + name.length + data.length;
  }

  const directory = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...local, directory, end]);
}
