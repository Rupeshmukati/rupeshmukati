import { useSelector } from "react-redux";
import { RESUME_DOWNLOAD_URL } from "../../resources/siteLinks";

function Footer() {
  const { portfolioData } = useSelector((state) => state.root);
  
  const firstName = portfolioData?.intro?.firstName || "";
  const lastName = portfolioData?.intro?.lastName || "";

  return (
    <footer className="pt-6 pb-3 sm:pb-6" role="contentinfo">
      {/* Divider */}
      <hr className="h-[1px] w-full bg-gray-700 border-none" />

      {/* Footer Text */}
      <div className="flex flex-col items-center justify-center mt-6 opacity-70 text-center">
        <p className="text-white mb-1">
          © {new Date().getFullYear()} Designed and Developed By
        </p>
        {firstName || lastName ? (
          <p className="text-white mb-0">
            <span className="font-semibold">
              {firstName} {lastName}
            </span>
          </p>
        ) : null}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-5">
        <a
          href={RESUME_DOWNLOAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-tertiary hover:text-white"
        >
          Download Resume
        </a>
      </div>
    </footer>
  );
}

export default Footer;
