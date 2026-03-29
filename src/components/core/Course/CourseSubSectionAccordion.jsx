import React, { useEffect, useRef, useState } from "react"
import { AiOutlineDown } from "react-icons/ai"
import { HiOutlineVideoCamera } from "react-icons/hi"

const formatDuration = (seconds) => {
  const totalSeconds = Number(seconds);

  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);

  return `${mins}min ${secs}sec`;
};

function CourseSubSectionAccordion({ subSec }) {
  return (
    <div>
      <div className="flex justify-between py-2">
        <div className={`flex items-center gap-2`}>
          <span>
            <HiOutlineVideoCamera />
          </span>
           <p className="text-sm text-richblack-300">
    {formatDuration(subSec?.timeDuration)}
  </p>
        </div>
      </div>
    </div>
  )
}

export default CourseSubSectionAccordion