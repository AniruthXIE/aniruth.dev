'use client';

/**
 * Profile Section Component
 * Displays personal information and introduction
 */

interface Profile {
  name?: string;
  title?: string;
  phone?: string;
  email?: string;
  line?: string;
  linkedin?: string;
  github?: string;
  introduction?: string;
  photo?: { url: string; alt: string };
}

interface ProfileSectionProps {
  profile?: Profile;
}

export function ProfileSection({ profile }: ProfileSectionProps) {
  // Default data from CV
  const data: Profile = profile || {
    name: 'Aniruth Ketsakul',
    title: 'FullStack Developer',
    phone: '0971597546',
    email: 'aniruthopal@gmail.com',
    line: 'Pal_Aniruth',
    linkedin: '',
    github: '',
    introduction: 'Experienced FullStack Developer with 3+ years of expertise in developing scalable web applications and enterprise systems for major retail chains and banking sector. Proven track record of improving system performance and reducing deployment time.',
  };

  return (
    <section className="py-12 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold">
              {data.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              {data.name}
            </h1>
            <p className="text-xl text-blue-600 dark:text-blue-400 mb-4">
              {data.title}
            </p>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-6">
              {data.phone && (
                <div className="flex items-center gap-1">
                  <span>📱</span>
                  <span>{data.phone}</span>
                </div>
              )}
              {data.email && (
                <div className="flex items-center gap-1">
                  <span>📧</span>
                  <a href={`mailto:${data.email}`} className="hover:text-blue-600">
                    {data.email}
                  </a>
                </div>
              )}
              {data.line && (
                <div className="flex items-center gap-1">
                  <span>💬</span>
                  <span>Line: {data.line}</span>
                </div>
              )}
            </div>

            {/* Introduction */}
            {data.introduction && (
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {data.introduction}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
