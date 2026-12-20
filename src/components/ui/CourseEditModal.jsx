"use client";


import { authClient } from "@/lib/auth-client";
import {
    Button,
    Form,
    Input,
    Label,
    Modal,
    Surface,
    TextField,
    useOverlayState,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import { BiEdit } from "react-icons/bi";
import { HiOutlineChevronDown, HiOutlinePencilAlt } from "react-icons/hi";



const categories = [
    'Web Development',
    'Data Science',
    'Design',
    'Business',
    'AI/Machine Learning',
    'Personal Development',
];

const fieldClass =
    'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100';

const labelClass = 'mb-2 block text-sm font-bold text-slate-700';

const Field = ({ label, children, className = '' }) => (
    <div className={className}>
        <label className={labelClass}>{label}</label>
        {children}
    </div>
);

export function CourseEditModal({ course }) {

    const {
        _id,
        thumbnail,
        title,
        description,
        category,
        price,
        duration,
    } = course;


    const state = useOverlayState();

    const router = useRouter()
    const handleSubmit = async (e) => {
        
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const upadatedData = Object.fromEntries(formData.entries());

        const { data: tokenData } = await authClient.token()

        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/courses/${_id}`, {
            method: 'PATCH',
            headers: {
                'content-type': 'application/json',
                authorization: `Bearer ${tokenData?.token}`
            },
            body: JSON.stringify(upadatedData)

        })

        await res.json()
        if (res.ok) {
            state.close();
            router.refresh();
        }


    };

    return (
        <Modal state={state}>
            <button
                type="button"
                onClick={state.open}
                className="flex items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-blue-50 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white"
            >
                <HiOutlinePencilAlt className="text-base" /> Edit
            </button>
            <Modal.Backdrop>
                <Modal.Container placement="auto">
                    <Modal.Dialog className="sm:max-w-md">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                                <BiEdit className="size-5" />
                            </Modal.Icon>
                            <Modal.Heading>Edit</Modal.Heading>
                            <p className="mt-1.5 text-sm leading-5 text-muted">
                                Fill out the form below and we'll get back to you. The modal adapts automatically
                                when the keyboard appears on mobile.
                            </p>
                        </Modal.Header>
                        <Modal.Body className="p-6">
                            <Surface variant="default">
                                <form onSubmit={handleSubmit} className="mt-10 space-y-6">
                                    <Field label="Course Title">
                                        <input
                                            defaultValue={title}
                                            required
                                            name="title"
                                            type="text"
                                            placeholder="e.g. Next.js 15 Masterclass"
                                            className={fieldClass}
                                        />
                                    </Field>

                                    <Field label="Description">
                                        <textarea
                                            required
                                            defaultValue={description}
                                            name="description"
                                            rows={5}
                                            placeholder="What will students learn in this course?"
                                            className={`${fieldClass} resize-none`}
                                        />
                                    </Field>

                                    <div className="grid gap-6 md:grid-cols-2">
                                        <Field label="Thumbnail URL">
                                            <input
                                                defaultValue={thumbnail}
                                                required
                                                name="thumbnail"
                                                type="url"
                                                placeholder="https://images.unsplash.com/..."
                                                className={fieldClass}
                                            />
                                        </Field>

                                        <Field label="Category">
                                            <div className="relative">
                                                <select required name="category" defaultValue={category} className={`${fieldClass} appearance-none pr-11`}>
                                                    <option value="" disabled>
                                                        Select a category
                                                    </option>
                                                    {categories.map((c) => (
                                                        <option key={c} value={c}>
                                                            {c}
                                                        </option>
                                                    ))}
                                                </select>
                                                <HiOutlineChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                            </div>
                                        </Field>

                                        <Field label="Price ($)">
                                            <input
                                                defaultValue={price}
                                                required
                                                name="price"
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                placeholder="0.00"
                                                className={fieldClass}
                                            />
                                        </Field>

                                        <Field label="Duration">
                                            <input
                                                defaultValue={duration}
                                                required
                                                name="duration"
                                                type="text"
                                                placeholder="e.g. 12h 30m"
                                                className={fieldClass}
                                            />
                                        </Field>
                                    </div>

                                    <div className="flex flex-col-reverse gap-4 pt-4 md:flex-row md:items-center md:justify-between">
                                        <button
                                            type="button"
                                            onClick={state.close}
                                            className="rounded-2xl px-6 py-3 font-bold text-slate-700 transition hover:bg-slate-100 md:w-40"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="flex-1 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 font-bold text-white shadow-lg shadow-blue-300/60 transition hover:-translate-y-0.5 hover:shadow-blue-400/70"
                                        >
                                            Save
                                        </button>
                                    </div>
                                </form>
                            </Surface>
                        </Modal.Body>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}