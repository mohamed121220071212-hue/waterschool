
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, ViewState, UserSettings, Grade, Semester, SubjectType, Specialization, Subject, Announcement } from './types';
import SeaBackground from './components/AnimatedBackground';
import Layout from './components/Layout';
import Splash from './components/Splash';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import DailyPlan from './components/DailyPlan';
import { AdminLogin, AdminDashboard } from './components/AdminPanel';
import { io } from 'socket.io-client';

const INITIAL_SETTINGS: UserSettings = {
  studentName: 'اسم الطالب',
  coins: 0,
  theme: 'light',
  fontSize: 18,
  elementSize: 100,
  primaryColor: '#1e40af'
};

const ErrorDetectionModal: React.FC<{ isOpen: boolean; onClose: () => void; videoId: string }> = ({ isOpen, onClose, videoId }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-[3rem] shadow-2xl border-4 border-amber-500 p-8 md:p-12 text-right overflow-hidden relative">
        <div className="absolute top-0 left-0 w-32 h-32 bg-amber-500/10 rounded-br-full -ml-10 -mt-10"></div>
        <div className="flex items-center gap-5 mb-8 border-b-2 border-slate-100 dark:border-slate-800 pb-6 relative z-10">
          <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-4xl animate-pulse">🛠️</div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">مركز فحص الأعطال</h2>
            <p className="text-amber-600 dark:text-amber-400 font-bold">حلول تقنية فورية لمشاكل العرض</p>
          </div>
        </div>
        <div className="space-y-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
              <h3 className="font-black text-blue-700 dark:text-blue-400 mb-3 text-lg">الأسباب المحتملة 🧐</h3>
              <ul className="text-sm font-bold text-slate-600 dark:text-slate-300 space-y-3">
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span>حظر الكوكيز الخارجية</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span>إضافات منع الإعلانات</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span>الفيديو مقيد بخصوصية</li>
              </ul>
            </div>
            <div className="p-5 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-200 dark:border-amber-800/30">
              <h3 className="font-black text-amber-700 dark:text-amber-300 mb-3 text-lg">خطوات الحل 🚀</h3>
              <ul className="text-sm font-bold text-slate-600 dark:text-slate-300 space-y-3">
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-amber-500 rounded-full"></span>تحديث الصفحة (F5)</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-amber-500 rounded-full"></span>استخدام متصفح Chrome</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-amber-500 rounded-full"></span>الفتح المباشر أدناه</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" className="bg-blue-800 text-white font-black py-5 rounded-2xl text-center hover:bg-blue-900 transition-all shadow-xl text-xl flex items-center justify-center gap-4 group">
              <span>مشاهدة الدرس في يوتيوب مباشرة</span>
              <span className="text-2xl group-hover:translate-x-[-10px] transition-transform">🌐</span>
            </a>
            <button onClick={onClose} className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-black py-4 rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">متابعة المحاولة هنا</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const LectureNotes: React.FC<{ subjectId: string; index: number }> = ({ subjectId, index }) => {
  const storageKey = `note_${subjectId}_${index}`;
  const [note, setNote] = useState(() => localStorage.getItem(storageKey) || '');
  useEffect(() => { localStorage.setItem(storageKey, note); }, [note, storageKey]);
  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex items-center gap-3 text-blue-800 dark:text-blue-400">
        <span className="text-4xl">🗒️</span>
        <h4 className="font-black text-2xl">مفكرة المحاضرة</h4>
      </div>
      <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="سجل أهم النقاط البرمجية أو الملاحظات..." className="flex-1 w-full p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 focus:border-blue-600 outline-none text-slate-800 dark:text-white shadow-inner transition-all resize-none leading-relaxed text-xl" />
      <div className="flex items-center justify-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-2xl text-xs font-bold text-green-700 dark:text-green-400 border border-green-100 dark:border-green-800/50">
        <span className="w-3 h-3 bg-green-500 rounded-full animate-ping"></span>
        <span>البيانات محفوظة تلقائياً</span>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('water_school_v3_solid');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });
  const [state, setState] = useState<AppState>({ currentView: 'splash' });
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [adminToken, setAdminToken] = useState<string | null>(localStorage.getItem('admin_token'));
  const [selectedLectureIndex, setSelectedLectureIndex] = useState<number | null>(null);
  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);

  useEffect(() => {
    const socket = io();
    
    socket.on('data_updated', (data: { subjects: Subject[], announcements: Announcement[] }) => {
      setSubjects(data.subjects);
      setAnnouncements(data.announcements);
    });

    // Initial fetch
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        setSubjects(data.subjects);
        setAnnouncements(data.announcements);
      });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('water_school_v3_solid', JSON.stringify(settings));
    document.documentElement.style.fontSize = `${settings.fontSize}px`;
    document.documentElement.style.setProperty('--icon-scale', (settings.elementSize / 100).toString());
    settings.theme === 'dark' ? document.documentElement.classList.add('dark') : document.documentElement.classList.remove('dark');
  }, [settings]);

  const setView = useCallback((view: ViewState) => {
    setState(prev => ({ ...prev, currentView: view }));
    if (view !== 'subject_detail') setSelectedLectureIndex(null);
  }, []);

  const handleBack = useCallback(() => {
    const { currentView, selectedGrade } = state;
    if (currentView === 'subject_detail') selectedLectureIndex !== null ? setSelectedLectureIndex(null) : setView('subject_list');
    else if (currentView === 'subject_list') setView('semester');
    else if (currentView === 'semester') selectedGrade === Grade.Third ? setView('specialization') : setView('home');
    else if (currentView === 'specialization') setView('home');
    else setView('home');
  }, [state, setView, selectedLectureIndex]);

  const renderContent = () => {
    switch (state.currentView) {
      case 'splash': return <Splash studentName={settings.studentName} onStart={() => setView('home')} />;
      case 'home': return (
        <div className="space-y-8">
          {announcements.length > 0 && (
            <div className="animate-fadeIn space-y-2">
              {announcements.map(ann => (
                <div key={ann.id} className={`p-4 rounded-2xl border-2 font-bold text-right ${
                  ann.type === 'success' ? 'bg-green-50 border-green-200 text-green-700' :
                  ann.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                  ann.type === 'error' ? 'bg-red-50 border-red-200 text-red-700' :
                  'bg-blue-50 border-blue-200 text-blue-700'
                }`}>
                  {ann.text}
                </div>
              ))}
            </div>
          )}
          <Dashboard onSelectGrade={(grade) => {
            if (grade === Grade.Third) setState(prev => ({ ...prev, selectedGrade: grade, currentView: 'specialization' }));
            else setState(prev => ({ ...prev, selectedGrade: grade, selectedSpecialization: Specialization.General, currentView: 'semester' }));
          }} />
        </div>
      );
      case 'admin_login': 
        return <AdminLogin onLogin={(token) => {
          setAdminToken(token);
          localStorage.setItem('admin_token', token);
          setView('admin_dashboard');
        }} />;
      case 'admin_dashboard':
        if (!adminToken) { setView('admin_login'); return null; }
        return <AdminDashboard 
          token={adminToken} 
          initialData={{ subjects, announcements }} 
          onBack={() => {
            setAdminToken(null);
            localStorage.removeItem('admin_token');
            setView('home');
          }} 
        />;
      case 'daily_plan': return <DailyPlan />;
      case 'specialization': return (
        <div className="space-y-10 animate-fadeIn text-right">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white border-r-8 border-blue-800 pr-6">اختر المسار المهني - {Grade.Third}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[Specialization.Labs, Specialization.Stations, Specialization.Networks].map((spec) => (
              <button key={spec} onClick={() => setState(prev => ({ ...prev, selectedSpecialization: spec, currentView: 'semester' }))} className="solid-card p-12 rounded-[2.5rem] hover:-translate-y-2 transition-all flex flex-col items-center gap-8 group">
                <div className="icon-scalable w-24 h-24 bg-blue-50 dark:bg-slate-800 rounded-3xl flex items-center justify-center text-5xl group-hover:scale-110 transition-all">{spec === Specialization.Labs ? '🧪' : spec === Specialization.Stations ? '🏗️' : '🕸️'}</div>
                <span className="block text-2xl font-black text-slate-800 dark:text-white">{spec}</span>
              </button>
            ))}
          </div>
        </div>
      );
      case 'semester': return (
        <div className="space-y-10 animate-fadeIn text-right">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white border-r-8 border-blue-600 pr-6">النظام الدراسي لـ {state.selectedGrade}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[Semester.First, Semester.Second].map((s) => (
              <button key={s} onClick={() => setState(prev => ({ ...prev, selectedSemester: s, selectedSubjectType: SubjectType.Cultural, currentView: 'subject_list' }))} className="solid-card p-12 rounded-[2.5rem] hover:scale-105 transition-all flex flex-col items-center gap-8 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-bl-[5rem] -mr-10 -mt-10"></div>
                <div className="icon-scalable w-24 h-24 bg-blue-50 dark:bg-slate-800 rounded-3xl flex items-center justify-center text-4xl">📖</div>
                <span className="text-3xl font-black text-slate-800 dark:text-white">{s}</span>
              </button>
            ))}
          </div>
        </div>
      );
      case 'subject_list':
        const filteredSubjects = subjects.filter(s => 
          s.grade === state.selectedGrade && 
          (s.specialization === state.selectedSpecialization || !s.specialization || s.specialization === Specialization.General) &&
          s.semester.includes(state.selectedSemester!) &&
          s.type === state.selectedSubjectType
        );
        return (
          <div className="space-y-8 animate-fadeIn text-right">
             <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6 mb-10">
                <div className="border-r-8 border-blue-700 pr-6">
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white">{state.selectedGrade}</h2>
                  <p className="text-blue-700 dark:text-blue-400 font-bold text-lg">{state.selectedSpecialization !== Specialization.General ? state.selectedSpecialization : ''} {state.selectedSemester}</p>
                </div>
                <div className="flex bg-slate-100 dark:bg-slate-800 p-2 rounded-2xl border-2 border-slate-200 dark:border-slate-700 shadow-inner">
                  {[SubjectType.Cultural, SubjectType.Technical].map(type => (
                    <button key={type} onClick={() => setState(prev => ({ ...prev, selectedSubjectType: type }))} className={`px-8 py-3 rounded-xl font-black transition-all ${state.selectedSubjectType === type ? 'bg-blue-800 text-white shadow-xl scale-105' : 'text-slate-500'}`}>{type}</button>
                  ))}
                </div>
             </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredSubjects.length > 0 ? filteredSubjects.map(subject => (
                <button key={subject.id} onClick={() => setState(prev => ({ ...prev, selectedSubject: subject, currentView: 'subject_detail' }))} className="solid-card p-10 rounded-[2.5rem] flex items-center gap-8 group hover:border-blue-700 hover:shadow-2xl transition-all text-right">
                  <div className="icon-scalable w-24 h-24 bg-slate-50 dark:bg-slate-800 text-4xl flex items-center justify-center rounded-[1.5rem] border-2 border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-all">{subject.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-black text-slate-900 dark:text-white text-2xl mb-2">{subject.name}</h4>
                    <p className="text-sm font-bold text-slate-400">انقر لعرض المحاضرات</p>
                  </div>
                </button>
              )) : (
                <div className="col-span-full py-20 text-center bg-white/50 dark:bg-slate-900/50 rounded-3xl border-4 border-dashed border-slate-200 dark:border-slate-800">
                   <p className="text-2xl font-black text-slate-400 italic">لا توجد مواد مضافة لهذا القسم حالياً</p>
                </div>
              )}
            </div>
          </div>
        );
      case 'subject_detail':
        const subj = state.selectedSubject;
        if (!subj) return null;
        if (selectedLectureIndex === null) {
            return (
              <div className="animate-fadeIn space-y-10 text-right">
                <div className="solid-card rounded-[3.5rem] p-10 md:p-16 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/5 rounded-br-[10rem] -ml-20 -mt-20"></div>
                    <div className="flex flex-col md:flex-row items-center gap-10 mb-14 border-b-2 border-slate-100 dark:border-slate-800 pb-12 relative z-10">
                        <div className="icon-scalable w-32 h-32 bg-gradient-to-br from-blue-700 to-blue-900 text-white rounded-[2.5rem] flex items-center justify-center text-6xl shadow-2xl border-4 border-white dark:border-slate-700">{subj.icon}</div>
                        <div className="text-center md:text-right">
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-3">{subj.name}</h2>
                            <p className="text-blue-600 dark:text-blue-400 font-black text-xl">اختر المحاضرة المطلوبة لمتابعة الشرح الفني</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                        {(() => {
                          const displayLectures = (subj.lectures && subj.lectures.length > 0) ? subj.lectures : (subj.videoUrls || []);
                          if (displayLectures.length > 0) {
                            return displayLectures.map((lecture, idx) => {
                                const lectureTitle = typeof lecture === 'string' ? `المحاضرة ${idx + 1}` : (lecture.title || `المحاضرة ${idx + 1}`);
                                return (
                                  <button key={idx} onClick={() => setSelectedLectureIndex(idx)} className="p-10 bg-white dark:bg-slate-800/40 rounded-[3rem] border-2 border-slate-100 dark:border-slate-700 hover:border-blue-600 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group flex flex-col items-center gap-6">
                                      <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-[2rem] flex items-center justify-center text-4xl font-black group-hover:bg-blue-800 group-hover:text-white transition-all">{idx + 1}</div>
                                      <div className="text-center">
                                        <span className="block font-black text-2xl text-slate-800 dark:text-white mb-2">{lectureTitle}</span>
                                        <span className="text-sm font-bold text-slate-400 group-hover:text-blue-600 transition-all">مشاهدة وتدوين الملاحظات 📗</span>
                                      </div>
                                  </button>
                                );
                            });
                          }
                          return (
                            <div className="col-span-full py-24 text-center bg-slate-50 dark:bg-slate-800/20 rounded-[4rem] border-4 border-dashed border-slate-200 dark:border-slate-700">
                                <span className="text-8xl block mb-8 grayscale">🎥</span>
                                <p className="font-black text-slate-400 text-2xl italic">المحتوى المرئي غير متوفر حالياً لهذه المادة</p>
                            </div>
                          );
                        })()}
                    </div>
                </div>
              </div>
            );
        }
        const displayLectures = (subj.lectures && subj.lectures.length > 0) ? subj.lectures : (subj.videoUrls || []);
        const currentLecture = displayLectures[selectedLectureIndex];
        const currentVideoUrl = typeof currentLecture === 'string' ? currentLecture : currentLecture.url;
        const lectureTitle = typeof currentLecture === 'string' ? `الدرس ${selectedLectureIndex + 1}` : (currentLecture.title || `الدرس ${selectedLectureIndex + 1}`);
        
        const videoIdMatch = currentVideoUrl.match(/(?:embed\/|v=|\/v\/|youtu\.be\/|\/embed\/|watch\?v=|\&v=)([a-zA-Z0-9_-]{11})/);
        const videoId = videoIdMatch ? videoIdMatch[1] : '';
        const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`;
        return (
          <div className="animate-fadeIn space-y-10 text-right pb-20">
            <ErrorDetectionModal isOpen={isErrorModalOpen} onClose={() => setIsErrorModalOpen(false)} videoId={videoId} />
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white/95 dark:bg-slate-900/95 p-6 rounded-[2.5rem] shadow-xl backdrop-blur-xl border-2 border-white dark:border-slate-800">
              <button onClick={() => setSelectedLectureIndex(null)} className="flex items-center gap-3 text-white font-black bg-blue-700 px-8 py-4 rounded-2xl shadow-lg hover:bg-blue-800 hover:scale-105 transition-all">
                  <span className="text-2xl">🔙</span><span>العودة للمنهج</span>
              </button>
              <div className="text-center md:text-right">
                <h3 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight">{subj.name} <span className="text-blue-600 mx-2">|</span> {lectureTitle}</h3>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                <div className="lg:col-span-7 flex flex-col gap-8">
                  <div className="solid-card rounded-[3.5rem] p-4 shadow-2xl overflow-hidden bg-black aspect-video relative border-4 border-white dark:border-slate-800">
                      <iframe key={selectedLectureIndex} className="w-full h-full rounded-[2.5rem]" src={embedUrl} title={`${subj.name} - ${lectureTitle}`} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
                  </div>
                  <div className="flex flex-col gap-6 bg-white/90 dark:bg-slate-900/90 p-8 rounded-[3rem] backdrop-blur-lg border-2 border-white dark:border-slate-800 shadow-xl">
                      <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                        <button onClick={() => setIsErrorModalOpen(true)} className="flex items-center justify-center gap-4 bg-amber-500 text-white px-10 py-5 rounded-2xl font-black hover:bg-amber-600 transition-all shadow-xl active:scale-95 text-lg">
                            <span className="text-3xl animate-bounce">🛠️</span><span>الكشف عن الأخطاء</span>
                        </button>
                        <div className="flex gap-4">
                          <button onClick={() => selectedLectureIndex > 0 && setSelectedLectureIndex(selectedLectureIndex - 1)} disabled={selectedLectureIndex === 0} className={`px-8 py-5 rounded-2xl font-black transition-all ${selectedLectureIndex === 0 ? 'bg-slate-200 text-slate-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-600 hover:text-white'}`}>السابق</button>
                          <button onClick={() => {
                            const total = displayLectures.length;
                            if (selectedLectureIndex < total - 1) setSelectedLectureIndex(selectedLectureIndex + 1);
                          }} disabled={selectedLectureIndex === displayLectures.length - 1} className={`px-12 py-5 rounded-2xl font-black transition-all ${selectedLectureIndex === displayLectures.length - 1 ? 'bg-slate-200 text-slate-400' : 'bg-blue-800 text-white hover:bg-blue-900 shadow-xl'}`}>التالي</button>
                        </div>
                      </div>
                  </div>
                </div>
                <div className="lg:col-span-5 flex flex-col h-full min-h-[500px]">
                  <div className="solid-card rounded-[3.5rem] p-10 h-full shadow-2xl border-4 border-white dark:border-slate-800">
                      <LectureNotes subjectId={subj.id} index={selectedLectureIndex} />
                  </div>
                </div>
            </div>
            <div className="py-12 flex justify-center">
              <button onClick={() => { setSettings(p => ({...p, coins: p.coins + 40})); setSelectedLectureIndex(null); }} className="px-24 py-8 bg-gradient-to-r from-blue-800 to-indigo-950 text-white font-black text-3xl rounded-[3rem] shadow-2xl hover:scale-105 active:scale-95 transition-all border-b-[15px] border-blue-950 flex items-center gap-10 group">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-125 transition-transform"><span className="text-4xl">🎯</span></div>
                  <span>تم إنهاء مشاهدة المحاضرة</span>
              </button>
            </div>
          </div>
        );
      case 'settings': return <Settings settings={settings} onUpdate={setSettings} onAdminClick={() => setView('admin_login')} />;
      default: return null;
    }
  };

  return (
    <Layout settings={settings} currentView={state.currentView} onBack={handleBack} setView={setView}>
      <SeaBackground />
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-10">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
