"use client"

import React from 'react';
import { HiOutlineCheckCircle } from 'react-icons/hi';
import { CourseEditModal } from './CourseEditModal';
import { DeleteAlert } from './DeleteAlert';
import { authClient } from '@/lib/auth-client';
import { toast } from 'react-toastify';

const features = ['Lifetime Access', 'Expert Guidance', 'Verified Certificate'];

const EnrolledCard = ({ course }) => {

    const {
        data: session,
    } = authClient.useSession()

    const user = session?.user


    const {
        _id,
        thumbnail,
        title,
        description,
        category,
        price,
        duration,
        instructor = 'Mentora Instructor',
    } = course;






    const handleEnrolled = async () => {

        const enrolledData = {

            userID: user?.id,
            userName: user?.name,
            userImage: user?.image,
            userEmail: user?.email,
            courseID: _id,
            courseTitle: title,
            courseThumbnail: thumbnail,
            courseDescription: description,
            courseCategory: category,
            courseDuration: duration

        }

        const { data: tokenData } = await authClient.token()
        // console.log(tokenData);

        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/enrolledCourse`, {
            method: "POST",
            headers: {
                'content-type': 'application/json',
                authorization: `Bearer ${tokenData?.token}`
            },
            body: JSON.stringify(enrolledData)
        });

        await res.json()


        if (res.ok) {
            toast.success(`${title} is successfully enrolled`)
        }


    }


    return (
        <div className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-[0_30px_70px_-25px_rgba(37,99,235,0.35)] backdrop-blur-xl">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-slate-400">Course price</p>
            <p className="mt-2 text-5xl font-black text-blue-600">${price}</p>

            <p className="mt-6 text-sm text-slate-600">
                <span className="font-bold text-slate-900">Instructor:</span> {instructor}
            </p>

            <div className="my-6 h-px bg-slate-100" />

            <ul className="space-y-3">
                {features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                        <HiOutlineCheckCircle className="text-lg text-blue-600" /> {f}
                    </li>
                ))}
            </ul>

            <button
                type="button"
                onClick={handleEnrolled}
                className="mt-8 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-4 font-bold text-white shadow-lg shadow-blue-300/60 transition hover:-translate-y-0.5 hover:shadow-blue-400/70"
            >
                Enroll Now
            </button>

            {/* Admin actions */}
            <div className="mt-4 grid grid-cols-2 gap-3">
                <CourseEditModal course={course} />
                <DeleteAlert course={course} />
            </div>

            <p className="mt-4 text-center text-xs font-semibold text-slate-400">
                30-Day Money-Back Guarantee • Secure Payment
            </p>
        </div>
    );
};

export default EnrolledCard;