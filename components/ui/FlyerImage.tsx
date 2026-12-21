"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function FlyerImage({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`${alt}を拡大して見る`}
        onClick={() => dialogRef.current?.showModal()}
        className="block w-full overflow-hidden rounded-md border border-zinc-800 bg-zinc-950/80 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          quality={90}
          priority
          sizes="(min-width: 1024px) 540px, calc(100vw - 24px)"
          className="block h-auto w-full"
        />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={`${alt}の拡大表示`}
        onClose={() => setZoomed(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="fixed inset-0 m-auto h-[100dvh] max-h-none w-screen max-w-none overflow-auto bg-black/95 p-0 text-white backdrop:bg-black/80"
      >
        <div className="sticky top-0 z-10 flex justify-end bg-black/80 p-3">
          <button
            type="button"
            aria-label="拡大表示を閉じる"
            onClick={() => dialogRef.current?.close()}
            className="flex h-11 w-11 items-center justify-center rounded border border-zinc-600 text-3xl leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div className="overflow-auto">
          <button
            type="button"
            aria-label={zoomed ? "画像を縮小する" : "画像を拡大する"}
            aria-pressed={zoomed}
            onClick={() => setZoomed((value) => !value)}
            style={{ maxWidth: zoomed ? undefined : width }}
            className={`mx-auto block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${zoomed ? "w-[200%] max-w-none cursor-zoom-out" : "w-full cursor-zoom-in"}`}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              unoptimized
              className="block h-auto w-full"
            />
          </button>
        </div>
      </dialog>
    </>
  );
}
