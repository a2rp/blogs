import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

const Home = lazy(() => import("./pages/home/index.jsx"));
const About = lazy(() => import("./pages/about/index.jsx"));
const Search = lazy(() => import("./pages/search/index.jsx"));
const NotFound = lazy(() => import("./pages/notFound/index.jsx"));
const BlogPost01 = lazy(() => import("./pages/blog/bios-and-uefi-how-a-computer-starts/index.jsx"));
const BlogPost02 = lazy(() => import("./pages/blog/ram-vs-storage-why-computers-need-both/index.jsx"));
const BlogPost03 = lazy(() => import("./pages/blog/compiler-interpreter-assembler-how-programs-run/index.jsx"));
const BlogPost04 = lazy(() => import("./pages/blog/the-kernel-heart-of-operating-system/index.jsx"));
const BlogPost05 = lazy(() => import("./pages/blog/device-drivers-how-hardware-talks-to-software/index.jsx"));
const BlogPost06 = lazy(() => import("./pages/blog/virtual-machines-running-multiple-os/index.jsx"));
const BlogPost07 = lazy(() => import("./pages/blog/iso-files-system-images/index.jsx"));
const BlogPost08 = lazy(() => import("./pages/blog/quick-format-vs-full-format/index.jsx"));
const BlogPost09 = lazy(() => import("./pages/blog/dns-how-domain-names-work/index.jsx"));
const BlogPost10 = lazy(() => import("./pages/blog/encryption-vs-hashing/index.jsx"));
const BlogPost11 = lazy(() => import("./pages/blog/apis-how-applications-communicate/index.jsx"));
const BlogPost12 = lazy(() => import("./pages/blog/unicode-and-utf8/index.jsx"));
const BlogPost13 = lazy(() => import("./pages/blog/open-source-software/index.jsx"));
const BlogPost14 = lazy(() => import("./pages/blog/malware-types-and-threats/index.jsx"));
const BlogPost15 = lazy(() => import("./pages/blog/system-restore/index.jsx"));
const BlogPost16 = lazy(() => import("./pages/blog/bootloaders-and-startup/index.jsx"));
const BlogPost17 = lazy(() => import("./pages/blog/motherboard-chipsets/index.jsx"));
const BlogPost18 = lazy(() => import("./pages/blog/refresh-rate-displays/index.jsx"));
const BlogPost19 = lazy(() => import("./pages/blog/thermal-throttling/index.jsx"));
const BlogPost20 = lazy(() => import("./pages/blog/processes-and-threads/index.jsx"));
const BlogPost21 = lazy(() => import("./pages/blog/race-conditions/index.jsx"));
const BlogPost22 = lazy(() => import("./pages/blog/stack-vs-heap-memory/index.jsx"));
const BlogPost23 = lazy(() => import("./pages/blog/checksums/index.jsx"));
const BlogPost24 = lazy(() => import("./pages/blog/firewalls/index.jsx"));
const BlogPost25 = lazy(() => import("./pages/blog/ssl-vs-tls/index.jsx"));
const BlogPost26 = lazy(() => import("./pages/blog/content-delivery-networks/index.jsx"));
const BlogPost27 = lazy(() => import("./pages/blog/fat32-ntfs-exfat-understanding-file-systems/index.jsx"));
const BlogPost28 = lazy(() => import("./pages/blog/source-code-to-machine-code/index.jsx"));
const BlogPost29 = lazy(() => import("./pages/blog/cache-memory-why-cpus-need-fast-memory/index.jsx"));
const BlogPost30 = lazy(() => import("./pages/blog/cors-cross-origin-resource-sharing/index.jsx"));
const BlogPost31 = lazy(() => import("./pages/blog/full-incremental-differential-backups/index.jsx"));
const BlogPost32 = lazy(() => import("./pages/blog/cookies-vs-sessions-how-websites-remember-you/index.jsx"));

const AppRoutes = () => {
    return (
        <Suspense fallback={<p role="status">Loading page...</p>}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/search" element={<Search />} />
                <Route path="/blog/bios-and-uefi-how-a-computer-starts" element={<BlogPost01 />} />
                <Route path="/blog/ram-vs-storage-why-computers-need-both" element={<BlogPost02 />} />
                <Route path="/blog/compiler-interpreter-assembler-how-programs-run" element={<BlogPost03 />} />
                <Route path="/blog/the-kernel-heart-of-operating-system" element={<BlogPost04 />} />
                <Route path="/blog/device-drivers-how-hardware-talks-to-software" element={<BlogPost05 />} />
                <Route path="/blog/virtual-machines-running-multiple-os" element={<BlogPost06 />} />
                <Route path="/blog/iso-files-system-images" element={<BlogPost07 />} />
                <Route path="/blog/quick-format-vs-full-format" element={<BlogPost08 />} />
                <Route path="/blog/dns-how-domain-names-work" element={<BlogPost09 />} />
                <Route path="/blog/encryption-vs-hashing" element={<BlogPost10 />} />
                <Route path="/blog/apis-how-applications-communicate" element={<BlogPost11 />} />
                <Route path="/blog/unicode-and-utf8" element={<BlogPost12 />} />
                <Route path="/blog/open-source-software" element={<BlogPost13 />} />
                <Route path="/blog/malware-types-and-threats" element={<BlogPost14 />} />
                <Route path="/blog/system-restore" element={<BlogPost15 />} />
                <Route path="/blog/bootloaders-and-startup" element={<BlogPost16 />} />
                <Route path="/blog/motherboard-chipsets" element={<BlogPost17 />} />
                <Route path="/blog/refresh-rate-displays" element={<BlogPost18 />} />
                <Route path="/blog/thermal-throttling" element={<BlogPost19 />} />
                <Route path="/blog/processes-and-threads" element={<BlogPost20 />} />
                <Route path="/blog/race-conditions" element={<BlogPost21 />} />
                <Route path="/blog/stack-vs-heap-memory" element={<BlogPost22 />} />
                <Route path="/blog/checksums" element={<BlogPost23 />} />
                <Route path="/blog/firewalls" element={<BlogPost24 />} />
                <Route path="/blog/ssl-vs-tls" element={<BlogPost25 />} />
                <Route path="/blog/content-delivery-networks" element={<BlogPost26 />} />
                <Route path="/blog/fat32-ntfs-exfat-understanding-file-systems" element={<BlogPost27 />} />
                <Route path="/blog/source-code-to-machine-code" element={<BlogPost28 />} />
                <Route path="/blog/cache-memory-why-cpus-need-fast-memory" element={<BlogPost29 />} />
                <Route path="/blog/cors-cross-origin-resource-sharing" element={<BlogPost30 />} />
                <Route path="/blog/full-incremental-differential-backups" element={<BlogPost31 />} />
                <Route path="/blog/cookies-vs-sessions-how-websites-remember-you" element={<BlogPost32 />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
