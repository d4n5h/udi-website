// Facebook's video embed player. It is loaded directly rather than behind a
// thumbnail, because the player ignores autoplay and would need a second click.
// The thumbnail size, when known, keeps the player at the video's shape.
export function FacebookVideo({
  href,
  width,
  height,
}: {
  href: string;
  width: number;
  height: number;
}) {
  const src = `https://www.facebook.com/plugins/video.php?${new URLSearchParams({
    href,
    show_text: "false",
  })}`;

  return (
    <span
      className="relative mt-auto block w-full bg-black"
      style={{ aspectRatio: width && height ? `${width} / ${height}` : "16 / 9" }}
    >
      <iframe
        className="absolute inset-0 size-full border-0"
        src={src}
        title="Facebook video"
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
      />
    </span>
  );
}
