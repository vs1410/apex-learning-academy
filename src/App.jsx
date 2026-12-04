import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CoursesSection from './components/CoursesSection';
import MethodologySection from './components/MethodologySection';
import FacultySection from './components/FacultySection';
import TestimonialsSection from './components/TestimonialsSection';
import AdmissionForm from './components/AdmissionForm';
import Footer from './components/Footer';
import { COURSES } from './data/academyData';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);

  const handleSelectProgram = (programTitle) => {
    setSubmittedRef(null);

    if (!programTitle) {
      setSelectedProgram('');
      return;
    }
    const matchedCourse = COURSES.find(
      (c) =>
        c.title === programTitle ||
        c.title.toLowerCase().includes(programTitle.toLowerCase()) ||
        programTitle.toLowerCase().includes(c.category.toLowerCase())
    );
    setSelectedProgram(matchedCourse ? matchedCourse.title : programTitle);
  };

  return (
    <div className="app-shell">
      <Navbar onOpenEnquiry={handleSelectProgram} />
      <main>
        <Hero onSelectProgram={handleSelectProgram} />
        <CoursesSection onEnquire={handleSelectProgram} />
        <MethodologySection />
        <FacultySection />
        <TestimonialsSection />
        <AdmissionForm
          selectedProgram={selectedProgram}
          onProgramChange={setSelectedProgram}
          submittedRef={submittedRef}
          onSubmittedChange={setSubmittedRef}
        />
      </main>
      <Footer onSelectProgram={handleSelectProgram} />
    </div>
  );
}
