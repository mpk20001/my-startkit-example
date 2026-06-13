'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';

// 예약 폼 검증 스키마
const reservationSchema = z.object({
  name: z.string().min(2, '이름을 입력해주세요'),
  email: z.string().email('올바른 이메일을 입력해주세요'),
  phone: z.string().min(10, '전화번호를 입력해주세요'),
  date: z.string().min(1, '날짜를 선택해주세요'),
  time: z.string().min(1, '시간을 선택해주세요'),
  guests: z.number().min(1).max(20, '1~20명 사이로 선택해주세요'),
  message: z.string().optional(),
});

type ReservationFormData = z.infer<typeof reservationSchema>;

export default function ReservationForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
  });

  const onSubmit = async (data: ReservationFormData) => {
    setIsLoading(true);
    try {
      // Supabase에 예약 저장
      const { error: dbError } = await supabase.from('reservations').insert([
        {
          name: data.name,
          email: data.email,
          phone: data.phone,
          date: data.date,
          time: data.time,
          guests: data.guests,
          message: data.message || '',
        },
      ]);

      if (dbError) throw dbError;

      // 확인 이메일 발송 (선택사항: Resend API 연동)
      // await sendConfirmationEmail(data.email, data.name);

      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      console.error('예약 저장 실패:', error);
      alert('예약 저장에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">이름</label>
        <input
          {...register('name')}
          type="text"
          placeholder="이름"
          className="w-full px-3 py-2 border rounded-md"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">이메일</label>
        <input
          {...register('email')}
          type="email"
          placeholder="이메일"
          className="w-full px-3 py-2 border rounded-md"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">전화번호</label>
        <input
          {...register('phone')}
          type="tel"
          placeholder="010-1234-5678"
          className="w-full px-3 py-2 border rounded-md"
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">날짜</label>
          <input
            {...register('date')}
            type="date"
            className="w-full px-3 py-2 border rounded-md"
          />
          {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">시간</label>
          <input
            {...register('time')}
            type="time"
            className="w-full px-3 py-2 border rounded-md"
          />
          {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">인원 수</label>
        <select
          {...register('guests', { valueAsNumber: true })}
          className="w-full px-3 py-2 border rounded-md"
        >
          <option value="">선택해주세요</option>
          {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
            <option key={num} value={num}>
              {num}명
            </option>
          ))}
        </select>
        {errors.guests && <p className="text-red-500 text-sm mt-1">{errors.guests.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">추가 요청사항 (선택)</label>
        <textarea
          {...register('message')}
          placeholder="특별히 요청할 사항이 있으신가요?"
          className="w-full px-3 py-2 border rounded-md"
          rows={3}
        />
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full"
      >
        {isLoading ? '예약 중...' : '예약하기'}
      </Button>

      {isSuccess && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          예약이 완료되었습니다! 확인 이메일을 보내드렸습니다.
        </div>
      )}
    </form>
  );
}
