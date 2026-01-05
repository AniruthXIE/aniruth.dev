import { Navigation } from '@/components/navigation';
import { ProfileSection } from '@/components/sections/profile-section';
import { ExperienceSection } from '@/components/sections/experience-section';
import { EducationSection } from '@/components/sections/education-section';
import { SkillsSection } from '@/components/sections/skills-section';
import { PDFExport } from '@/components/pdf-export';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />
      <PDFExport />

      {/* CV Container - optimized for print to fit on one page */}
      <div className="max-w-4xl mx-auto print:max-w-[210mm] print:mx-0 print:p-0">
        <div className="print:space-y-0">
          <ProfileSection />
          <ExperienceSection />
          <EducationSection />
          <SkillsSection />
        </div>

        {/* Footer */}
        <footer className="py-8 text-center text-sm text-gray-500 dark:text-gray-400 print:hidden">
          <p>© 2025 Aniruth Ketsakul. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
