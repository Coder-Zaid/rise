const ProgramsSection = () => {
  return (
    <section id="programs" className="section-padding">
      <div className="container-width px-6 lg:px-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl lg:text-4xl font-semibold text-white">
            Our Programs
          </h2>
          <p className="text-width-md text-gray-300 mx-auto">
            Tailored learning pathways for every stage of development
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">Foundation</h3>
            <p className="text-gray-300 mb-4">Grades 6-8</p>
            <p className="text-gray-400">Building strong fundamentals and learning habits</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">Development</h3>
            <p className="text-gray-300 mb-4">Grades 9-10</p>
            <p className="text-gray-400">Advanced concepts and critical thinking</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">Excellence</h3>
            <p className="text-gray-300 mb-4">Grades 11-12</p>
            <p className="text-gray-400">College preparation and leadership skills</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
