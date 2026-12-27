// Reuse the desktop's bundled BrowserFS without unpacking vendor/browserfs.tgz.
import BrowserFS from "../../public/System/BrowserFS/browserfs.min.js";

export const { BFSRequire, configure } = BrowserFS;
export const FileType = { FILE: 0o100000 };
export default BFSRequire("fs").Stats;
