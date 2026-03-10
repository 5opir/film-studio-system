'use client';
import { Dialog, DialogContent, DialogTitle } from '@mui/material';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import api from '@/lib/api';

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: (user: any, token: string) => void;
}

export default function LoginModal({ open, onClose, onSuccess }: Props) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle className="text-center">Вход</DialogTitle>
      <DialogContent>
        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={Yup.object({
            email: Yup.string().email('Неверный email').required('Обязательно'),
            password: Yup.string().required('Обязательно'),
          })}
          onSubmit={async (values, { setSubmitting, setFieldError }) => {
            try {
              const res = await api.post('/api/auth/login', values);
              onSuccess(res.data.user, res.data.token);
              onClose();
            } catch (err: any) {
              console.log(err.response?.data);
              setFieldError('password', err.response?.data?.message || 'Ошибка сервера');
            }
            setSubmitting(false);
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-6 py-4">
              <div>
                <label className="block font-medium mb-2">Email</label>
                <Field name="email" type="email" className="w-full p-3 border" />
                <ErrorMessage name="email" component="p" className="text-rose-500 text-sm mt-1" />
              </div>
              <div>
                <label className="block font-medium mb-2">Пароль</label>
                <Field name="password" type="password" className="w-full p-3 border" />
                <ErrorMessage name="password" component="p" className="text-rose-500 text-sm mt-1" />
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full text-white py-4 bg-rose-600 hover:bg-rose-700 rounded-full disabled:opacity-50"
              >
                Войти
              </button>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
}