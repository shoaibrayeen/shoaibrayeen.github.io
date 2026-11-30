import SectionHeader from './SectionHeader';

const Education = () => {
  const education = [
    {
      institution: "University of Delhi - Dept. of Computer Science",
      degree: "MCA (Master of Computer Applications)",
      grade: "83.93%",
      duration: "Jul 2017 - Jun 2020"
    },
    {
      institution: "Hansraj College, University of Delhi",
      degree: "B.Sc. (Hons.) Computer Science",
      grade: "88.41%",
      duration: "Jul 2014 - Jun 2017"
    }
    // COMMENTED - 12th and 10th Grade entries
    // {
    //   institution: "Sachidanand Inter College, U.P. Board",
    //   degree: "12th Grade",
    //   grade: "94.00%"
    // },
    // {
    //   institution: "Sachidanand Inter College, U.P. Board",
    //   degree: "10th Grade",
    //   grade: "87.83%"
    // }
  ];

  return (
    <section id="education" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[0.35fr_0.65fr] gap-12 lg:gap-16 items-start">
          <SectionHeader
            eyebrow="Foundations"
            title="Education"
            lead="Academic foundation that shaped my technical expertise and problem-solving approach."
          >
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 mt-8">
              <div className="text-center p-4 bg-stone-50 dark:bg-stone-950 rounded-lg">
                <div className="text-3xl font-extrabold text-stone-600 dark:text-stone-400">{education.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Degrees</div>
              </div>
              <div className="text-center p-4 bg-amber-50 dark:bg-amber-950 rounded-lg">
                <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">2014–2020</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">University of Delhi</div>
              </div>
            </div>
          </SectionHeader>

          <div className="space-y-8">
          {education.map((edu, index) => (
            <div key={index} className="bg-gradient-to-r from-stone-50 to-amber-50 dark:from-stone-950 dark:to-amber-950 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">{edu.degree}</h3>
                  <h4 className="text-lg text-stone-600 dark:text-stone-400 font-semibold mb-1">{edu.institution}</h4>
                  {edu.duration && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{edu.duration}</p>
                  )}
                </div>
                {/* COMMENTED - Grade percentages */}
                {/* <div className="mt-4 md:mt-0">
                  <span className="inline-block bg-stone-600 text-white px-4 py-2 rounded-full font-semibold">
                    🏆 {edu.grade}
                  </span>
                </div> */}
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
