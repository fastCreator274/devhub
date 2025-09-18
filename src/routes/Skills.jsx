// src/components/Skills.jsx
const skills = [
  { name: "Photoshop", level: 75, color: "bg-blue-500" },
  { name: "HTML5", level: 85, color: "bg-yellow-500" },
  { name: "WordPress", level: 70, color: "bg-green-500" },
  { name: "jQuery", level: 60, color: "bg-red-500" },
  { name: "CSS3", level: 90, color: "bg-purple-500" },
  { name: "SEO", level: 80, color: "bg-indigo-500" },
];

const Skills = () => {
  return (
    <section id="skills" className="px-6 py-12 bg-white">
      <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-2">
        My Specialty
      </h3>
      <h2 className="text-3xl font-bold mb-6">My Skills</h2>

      <p className="text-gray-600 mb-10 max-w-3xl">
        The Big Oxmox advised her not to do so, because there were thousands of
        bad Commas, wild Question Marks and devious Semikoli, but the Little
        Blind Text didn’t listen. She packed her seven versalia, put her initial
        into the belt and made herself on the way.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {skills.map((skill, i) => (
          <div key={i}>
            <div className="flex justify-between mb-1">
              <span className="font-medium text-gray-700">{skill.name}</span>
              <span className="text-sm text-gray-500">{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full">
              <div
                className={`${skill.color} h-2 rounded-full`}
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
