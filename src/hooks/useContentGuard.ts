import { useEffect } from "react";

function isMediaTarget(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest("img, svg") !== null;
}

function isEditableTarget(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest("input, textarea") !== null;
}

/**
 * 二本指クリック／右クリックのメニューを止める（検証への近道を減らす）。
 * ショートカットやメニューバーからの検証は防げない。
 * 画像・SVG のドラッグ保存も止める。入力欄の右クリックは残す。
 */
export function useContentGuard() {
  useEffect(() => {
    const blockContextMenu = (event: Event) => {
      if (isEditableTarget(event.target)) return;
      event.preventDefault();
    };
    const blockMediaDrag = (event: Event) => {
      if (isMediaTarget(event.target)) event.preventDefault();
    };

    document.addEventListener("contextmenu", blockContextMenu);
    document.addEventListener("dragstart", blockMediaDrag);
    return () => {
      document.removeEventListener("contextmenu", blockContextMenu);
      document.removeEventListener("dragstart", blockMediaDrag);
    };
  }, []);
}
