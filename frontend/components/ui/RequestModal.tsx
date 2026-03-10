'use client';
import { Dialog, DialogContent, DialogTitle } from '@mui/material';
import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import api from '@/lib/api';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function RequestModal({ open, onClose }: Props) {
  const [step, setStep] = useState<'type' | 'form'>('type');
  const [selectedType, setSelectedType] = useState('');

  const types = [
    { label: 'Реклама', value: 'Реклама' },
    { label: 'Клип', value: 'Клип' },
    { label: 'Reels', value: 'Reels' },
    { label: 'Другое', value: 'Другое' },
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle className="text-2xl font-bold text-center">Оставить заявку</DialogTitle>
      <DialogContent>
        {step === 'type' ? (
          <div className="grid grid-cols-2 gap-4 py-6">
            {types.map((t) => (
              <button
                key={t.value}
                onClick={() => {
                  setSelectedType(t.value);
                  setStep('form');
                }}
                className="p-6 border-2 border-zinc-700 hover:border-rose-600 rounded-2xl text-left transition"
              >
                <div className="text-xl font-semibold">{t.label}</div>
              </button>
            ))}
          </div>
        ) : (
          <Formik
            initialValues={{ description: '', deadlines: '', budget: 0 }}
            validationSchema={Yup.object({
              description: Yup.string().required('Обязательно'),
              deadlines: Yup.string().required('Обязательно'),
              budget: Yup.number().min(10000, 'Минимум 10000').required('Обязательно'),
            })}
            onSubmit={async (values, { setSubmitting }) => {
              try {
                const res = await api.post('/api/applications', { type: selectedType, ...values });
                alert('Заявка отправлена! Статус: ' + res.data.message);
                onClose();
              } catch (err) {
                alert('Ошибка: ' + (err as any).response?.data?.message);
              }
              setSubmitting(false);
            }}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6 py-4">
                <div>
                  <label className="block font-medium mb-2">Описание</label>
                  <Field name="description" as="textarea" className="w-full p-3 border" />
                  <ErrorMessage name="description" component="p" className="text-rose-500 text-sm mt-1" />
                </div>
                <div>
                  <label className="block font-medium mb-2">Сроки</label>
                  <Field name="deadlines" type="date" className="w-full p-3 border" />
                  <ErrorMessage name="deadlines" component="p" className="text-rose-500 text-sm mt-1" />
                </div>
                <div>
                  <label className="block font-medium mb-2">Бюджет</label>
                  <Field name="budget" type="number" className="w-full p-3 border" />
                  <ErrorMessage name="budget" component="p" className="text-rose-500 text-sm mt-1" />
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full text-white py-4 bg-rose-600 hover:bg-rose-700 rounded-full disabled:opacity-50"
                >
                  Отправить
                </button>
              </Form>
            )}
          </Formik>
        )}
      </DialogContent>
    </Dialog>
  );
}