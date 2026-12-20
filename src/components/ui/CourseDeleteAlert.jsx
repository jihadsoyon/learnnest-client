"use client";

import { authClient } from "@/lib/auth-client";
import { AlertDialog, Button } from "@heroui/react";
import { useRouter } from "next/navigation";

import { HiOutlineTrash } from "react-icons/hi";

export function CourseDeleteAlert({ course }) {
    // console.log(course);



    const router = useRouter()

    const handleDelete = async () => {

        const { data: tokenData } = await authClient.token()

        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/enrolledCourse/${course._id}`, {
            method: "DELETE",
            headers: {
                'content-type': 'application/json',
                authorization: `Bearer ${tokenData?.token}`
            }

        });

        if (!res.ok) {
            console.error("Delete failed:", res.status, await res.text());
            return;
        }

        router.refresh();
    };

    return (
        <AlertDialog>
            <Button
                variant="danger"
                className="flex items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 py-6 px-8 text-sm font-bold text-rose-500 transition hover:bg-rose-500 hover:text-white"
            >
                <HiOutlineTrash className="text-base" /> Delete
            </Button>
            <AlertDialog.Backdrop>
                <AlertDialog.Container>
                    <AlertDialog.Dialog className="sm:max-w-[400px]">
                        <AlertDialog.CloseTrigger />
                        <AlertDialog.Header>
                            <AlertDialog.Icon status="danger" />
                            <AlertDialog.Heading>Delete project permanently?</AlertDialog.Heading>
                        </AlertDialog.Header>
                        <AlertDialog.Body>
                            <p>
                                This will permanently delete <strong>{course.courseTitle}</strong> and all of its
                                data. This action cannot be undone.
                            </p>
                        </AlertDialog.Body>
                        <AlertDialog.Footer>
                            <Button slot="close" variant="tertiary">
                                Cancel
                            </Button>
                            <Button slot="close" variant="danger" onClick={handleDelete}>
                                Delete
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    );
}