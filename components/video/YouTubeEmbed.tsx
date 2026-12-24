/** The YouTube player. `start` jumps to a chapter; changing it reloads the frame there. */
export function YouTubeEmbed({ id, title, kind = 'film', start = 0, autoplay = false }: {
  id: string; title: string; kind?: 'film' | 'short'; start?: number; autoplay?: boolean;
}) {
  const query = new URLSearchParams({ rel: '0', ...(start ? { start: String(start) } : {}), ...(autoplay ? { autoplay: '1' } : {}) });
  return (
    <div className={`overflow-hidden rounded-[18px] bg-black ${kind === 'short' ? 'mx-auto aspect-[9/16] w-full max-w-[380px]' : 'aspect-video w-full'}`}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?${query}`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}
