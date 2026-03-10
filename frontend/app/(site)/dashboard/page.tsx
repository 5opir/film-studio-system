'use client';
import { useState, useEffect } from 'react';
import Navbar from '@/components/ui/Navbar';
import api from '@/lib/api';
import io from 'socket.io-client';
import { Alert } from '@mui/material';
import { useRouter } from 'next/navigation';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<{ _id: string; role: string } | null>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [notification, setNotification] = useState<string | null>(null);
  const [producerSubTab, setProducerSubTab] = useState<'applications' | 'content'>('applications');
  const [contentType, setContentType] = useState<'film' | 'reel'>('film');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/'); // Перенаправление на главную, если не авторизован
      return;
    }

    api.get('/api/auth/me')
      .then((res) => {
        setUser(res.data);
        localStorage.setItem('userId', res.data._id);
      })
      .catch((err) => {
        console.error('Error fetching user:', err);
        alert('Ошибка авторизации');
      });

    const socket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000');
    socket.on('connect', () => {
      console.log('Socket connected');
      const userId = localStorage.getItem('userId');
      if (userId) {
        socket.emit('join', userId);
      }
    });
    socket.on('notification', (msg: string) => {
      setNotification(msg);
      setTimeout(() => setNotification(null), 5000);
    });

    fetchApplications();

    return () => {
      socket.disconnect();
    };
  }, [router]);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/api/applications');
      setApplications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDecision = async (id: string, status: 'approved' | 'rejected', decision: string) => {
    try {
      await api.put(`/api/applications/${id}`, { status, producerDecision: decision });
      fetchApplications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateScript = async (appId: string, content: string) => {
    try {
      await api.post('/api/scripts', { applicationId: appId, content });
      fetchApplications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddFeedback = async (scriptId: string, comment: string) => {
    try {
      await api.post('/api/scripts/feedback', { scriptId, comment });
      fetchApplications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleApproveScript = async (scriptId: string) => {
    try {
      await api.put(`/api/scripts/${scriptId}/approve`);
      fetchApplications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateFinal = async (appId: string, finalDeadlines: string, finalBudget: number) => {
    try {
      await api.put(`/api/scripts/${appId}/final`, { finalDeadlines, finalBudget });
      fetchApplications();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <h1 className="text-5xl font-bold mb-12 text-center">Личный кабинет</h1>
        
        {notification && (
          <Alert severity="info" className="mb-8">
            {notification}
          </Alert>
        )}

        {user?.role === 'producer' && (
          <div className="mb-12">
            <div className="flex justify-center gap-6 mb-8">
              <button
                onClick={() => setProducerSubTab('applications')}
                className={`px-8 py-3 text-xl rounded-full transition ${producerSubTab === 'applications' ? 'bg-rose-600' : 'bg-zinc-900 hover:bg-zinc-800'}`}
              >
                Заявки
              </button>
              <button
                onClick={() => setProducerSubTab('content')}
                className={`px-8 py-3 text-xl rounded-full transition ${producerSubTab === 'content' ? 'bg-rose-600' : 'bg-zinc-900 hover:bg-zinc-800'}`}
              >
                Добавление контента
              </button>
            </div>
          </div>
        )}

        {producerSubTab === 'applications' && (
        <div className="space-y-8">
          {applications.map((app) => (
            <div key={app._id} className="bg-zinc-900 p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-2">{app.type}</h3>
              <p className="text-zinc-400 mb-4">{app.description}</p>
              <p>Сроки: {app.deadlines} | Бюджет: {app.budget}</p>
              <p className={`mt-2 font-medium ${app.status === 'approved' ? 'text-green-500' : app.status === 'rejected' ? 'text-red-500' : 'text-yellow-500'}`}>
                Статус: {app.status}
              </p>
              {user?.role === 'producer' && app.status === 'pending' && (
                <div className="mt-4 flex gap-4">
                  <button onClick={() => handleDecision(app._id, 'approved', 'Одобрено')} className="px-4 py-2 bg-green-600 rounded-lg">
                    Одобрить
                  </button>
                  <button onClick={() => handleDecision(app._id, 'rejected', 'Отклонено')} className="px-4 py-2 bg-red-600 rounded-lg">
                    Отклонить
                  </button>
                </div>
              )}
              {user?.role === 'scriptwriter' && app.status === 'approved' && !app.script && (
                <div className="mt-4">
                  <button onClick={() => handleCreateScript(app._id, prompt('Содержание сценария:') || '')} className="px-4 py-2 bg-blue-600 rounded-lg">
                    Загрузить сценарий
                  </button>
                </div>
              )}
              {user?.role === 'customer' && app.script && !app.script.approved && (
                <div className="mt-4">
                  <p>Сценарий: {app.script.content}</p>
                  <button onClick={() => handleAddFeedback(app.script._id, prompt('Комментарий:') || '')} className="px-4 py-2 bg-yellow-600 rounded-lg mr-2">
                    Добавить отзыв
                  </button>
                  <button onClick={() => handleApproveScript(app.script._id)} className="px-4 py-2 bg-green-600 rounded-lg">
                    Утвердить
                  </button>
                </div>
              )}
              {user?.role === 'director' && app.script?.approved && !app.finalDeadlines && (
                <div className="mt-4">
                  <button onClick={() => handleUpdateFinal(app._id, prompt('Итоговые сроки:') || '', parseInt(prompt('Итоговый бюджет:') || '0'))} className="px-4 py-2 bg-purple-600 rounded-lg">
                    Установить сроки и бюджет
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
        )}

        {user?.role === 'producer' && producerSubTab === 'content' && (
          <div className="mt-12 bg-zinc-900 p-8 rounded-2xl">
            <div className="flex justify-center gap-4 mb-8">
              <button
                onClick={() => setContentType('film')}
                className={`px-6 py-2 rounded-full transition ${contentType === 'film' ? 'bg-rose-600' : 'bg-zinc-800 hover:bg-zinc-700'}`}
              >
                Фильмы и сериалы
              </button>
              <button
                onClick={() => setContentType('reel')}
                className={`px-6 py-2 rounded-full transition ${contentType === 'reel' ? 'bg-rose-600' : 'bg-zinc-800 hover:bg-zinc-700'}`}
              >
                Реклама, клипы, Reels
              </button>
            </div>

            {contentType === 'film' && (
              <>
                <h2 className="text-3xl font-bold mb-6">Добавить фильм/сериал</h2>
                <Formik
                  initialValues={{
                    title: '',
                    description: '',
                    trailerUrl: '',
                    posterUrl: '',
                    type: 'Художественные',
                    fullVideoUrl: '',
                    credits: '',
                  }}
                  validationSchema={Yup.object({
                    title: Yup.string().required('Обязательно'),
                    description: Yup.string().required('Обязательно'),
                    trailerUrl: Yup.string().url('Неверный URL').required('Обязательно'),
                    posterUrl: Yup.string().url('Неверный URL'),
                    type: Yup.string().oneOf(['Художественные', 'Документальные']).required(),
                    fullVideoUrl: Yup.string().url('Неверный URL'),
                    credits: Yup.string(),
                  })}
                  onSubmit={async (values, { setSubmitting, resetForm }) => {
                    try {
                      await api.post('/api/films', values);
                      alert('Фильм добавлен!');
                      resetForm();
                    } catch (err) {
                      console.error(err);
                      alert('Ошибка добавления фильма');
                    }
                    setSubmitting(false);
                  }}
                >
                  {({ isSubmitting }) => (
                    <Form className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Название</label>
                        <Field name="title" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl" />
                        <ErrorMessage name="title" component="p" className="text-rose-500 text-sm mt-1" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Описание</label>
                        <Field name="description" as="textarea" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl" />
                        <ErrorMessage name="description" component="p" className="text-rose-500 text-sm mt-1" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">URL трейлера (Rutube)</label>
                        <Field name="trailerUrl" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl" />
                        <ErrorMessage name="trailerUrl" component="p" className="text-rose-500 text-sm mt-1" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">URL постера</label>
                        <Field name="posterUrl" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl" />
                        <ErrorMessage name="posterUrl" component="p" className="text-rose-500 text-sm mt-1" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Тип</label>
                        <Field as="select" name="type" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl">
                          <option value="Художественные">Художественные</option>
                          <option value="Документальные">Документальные</option>
                        </Field>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">URL полного видео (если доступно)</label>
                        <Field name="fullVideoUrl" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl" />
                        <ErrorMessage name="fullVideoUrl" component="p" className="text-rose-500 text-sm mt-1" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Титры</label>
                        <Field name="credits" as="textarea" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl" />
                        <ErrorMessage name="credits" component="p" className="text-rose-500 text-sm mt-1" />
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 bg-rose-600 hover:bg-rose-700 rounded-xl font-semibold disabled:opacity-50"
                      >
                        Добавить фильм
                      </button>
                    </Form>
                  )}
                </Formik>
              </>
            )}

            {contentType === 'reel' && (
              <>
                <h2 className="text-3xl font-bold mb-6">Добавить рекламу / клип / Reels</h2>
                <Formik
                  initialValues={{
                    title: '',
                    description: '',
                    videoUrl: '',
                    company: '',
                    type: 'Реклама',
                  }}
                  validationSchema={Yup.object({
                    title: Yup.string().required('Обязательно'),
                    description: Yup.string().required('Обязательно'),
                    videoUrl: Yup.string().url('Неверный URL').required('Обязательно'),
                    company: Yup.string().required('Обязательно'),
                    type: Yup.string().oneOf(['Реклама', 'Имидж', 'Клип', 'Reels']).required(),
                  })}
                  onSubmit={async (values, { setSubmitting, resetForm }) => {
                    try {
                      await api.post('/api/reels', values);
                      alert('Контент добавлен!');
                      resetForm();
                    } catch (err) {
                      console.error(err);
                      alert('Ошибка добавления контента');
                    }
                    setSubmitting(false);
                  }}
                >
                  {({ isSubmitting }) => (
                    <Form className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Название</label>
                        <Field name="title" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl" />
                        <ErrorMessage name="title" component="p" className="text-rose-500 text-sm mt-1" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Описание</label>
                        <Field name="description" as="textarea" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl" />
                        <ErrorMessage name="description" component="p" className="text-rose-500 text-sm mt-1" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">URL видео (Rutube)</label>
                        <Field name="videoUrl" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl" />
                        <ErrorMessage name="videoUrl" component="p" className="text-rose-500 text-sm mt-1" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Компания / Исполнитель</label>
                        <Field name="company" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl" />
                        <ErrorMessage name="company" component="p" className="text-rose-500 text-sm mt-1" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Тип контента</label>
                        <Field as="select" name="type" className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl">
                          <option value="Реклама">Реклама</option>
                          <option value="Имидж">Имидж</option>
                          <option value="Клип">Клип</option>
                          <option value="Reels">Reels</option>
                        </Field>
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 bg-rose-600 hover:bg-rose-700 rounded-xl font-semibold disabled:opacity-50"
                      >
                        Добавить контент
                      </button>
                    </Form>
                  )}
                </Formik>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}