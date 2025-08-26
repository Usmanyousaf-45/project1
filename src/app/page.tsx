import React from 'react'

const page = () => {
  return (
    <div>
      {/* Usman Yousaf Professional Bio (sabse upar) */}
      <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
        <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-full rounded-full mx-auto" src="usman.jpeg" alt="" width="384" height="512"/>
        <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
          <blockquote>
            <p className="text-lg font-medium">
              “Usman Yousaf is a passionate AI developer from Lalian, committed to building intelligent solutions that create real impact. Skilled in modern tools and frameworks, he blends technical expertise with innovative thinking. Always eager to learn, he stays ahead in the fast-changing world of artificial intelligence. With vision and determination, Usman is shaping his path as a future leader in technology.”
            </p>
          </blockquote>
          <figcaption className="font-medium">
            <div className="text-sky-500 dark:text-sky-400">
              Usman Yousaf
            </div>
            <div className="text-slate-700 dark:text-slate-500">
              AI developer lalian
            </div>
          </figcaption>
        </div>
      </figure>

      {/* Next Vision (ab mid mai) */}
      <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
        <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-full rounded-full mx-auto" src="Capture.PNG" alt="" width="384" height="512"/>
        <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
          <blockquote>
            <p className="text-lg font-medium">
              “The next vision of Usman Yousaf is to rise as a global force in Artificial Intelligence, building technologies that shape the future. He dreams of creating intelligent systems that transform lives, empower businesses, and inspire innovation worldwide. With courage, determination, and an unstoppable passion for learning, Usman is not just following trends—he is preparing to set them. His mission is clear: to leave a legacy in AI that defines progress for generations to come.”
            </p>
          </blockquote>
          <figcaption className="font-medium">
            <div className="text-sky-500 dark:text-sky-400">
              Usman Yousaf
            </div>
            <div className="text-slate-700 dark:text-slate-500">
              AI developer lalian
            </div>
          </figcaption>
        </div>
      </figure>

      {/* Last Vision (sabse neeche) */}
      <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
        <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-full rounded-full mx-auto" src="jia.jpg" alt="" width="384" height="512"/>
        <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
          <blockquote>
            <p className="text-lg font-medium">
              “The last vision of Usman Yousaf is to harness the power of Artificial Intelligence for humanity’s progress. He aspires to create solutions that not only drive innovation but also bring ease, growth, and opportunities to people’s lives. His ultimate dream is to stand as a pioneer whose work in AI leaves behind a legacy of knowledge, impact, and inspiration for future generations.”
            </p>
          </blockquote>
          <figcaption className="font-medium">
            <div className="text-sky-500 dark:text-sky-400">
              Usman Yousaf
            </div>
            <div className="text-slate-700 dark:text-slate-500">
              AI developer lalian
            </div>
          </figcaption>
        </div>
      </figure>
    </div>
  )
}

export default page
