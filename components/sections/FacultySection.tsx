const FacultySection = () => {
  const faculty = [
    {
      name: "Dr. Michael Chen",
      role: "Mathematics & Physics",
      bio: "15+ years of experience in advanced STEM education"
    },
    {
      name: "Prof. Emily Rodriguez",
      role: "Literature & Writing", 
      bio: "Published author and expert in creative writing"
    },
    {
      name: "Dr. James Wilson",
      role: "Computer Science",
      bio: "Former tech industry professional turned educator"
    }
  ];

  return (
    <section id="faculty" className="section-padding">
      <div className="container-width px-6 lg:px-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl lg:text-4xl font-semibold text-white">
            Our Expert Faculty
          </h2>
          <p className="text-width-md text-gray-300 mx-auto">
            Learn from educators who are leaders in their fields
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {faculty.map((member, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[var(--accent-sage)] to-[var(--primary-navy)] rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
              <p className="text-[var(--accent-sage)] mb-3">{member.role}</p>
              <p className="text-gray-400 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacultySection;
