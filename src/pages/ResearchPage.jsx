import React from "react";
import {renderPDFSection} from "../util";

function ResearchPage({papers}) {
    const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    return (
        <div className="px-4 sm:px-[9%] py-6 sm:py-10 text-[var(--color-text-base)]">
            {papers.map((paper) =>
                renderPDFSection(paper.title, paper.file, paper.description, isMobile)
            )}
        </div>
    );
}

export default ResearchPage;