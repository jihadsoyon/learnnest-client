"use client";

import { useEffect, useState, useTransition } from "react";
import { authClient } from "@/lib/auth-client";
import { AlertDialog, Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { HiOutlineTrash } from "react-icons/hi";

export function CourseDeleteAlert({ course }) {
    const router = useRouter();

    const [isOpen, setIsOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleted, setDeleted] = useState(false);
    const [error, setError] = useState("");
    const [isRefreshing, startTransition] = useTransition();

    // API delete cholche ba server data refresh hochche
    const busy = isDeleting || isRefreshing;

    // Delete ar refresh shesh hole dialog bondho koro
    useEffect(() => {
        if (deleted && !isRefreshing) {
            setIsOpen(false);
            setDeleted(false);
        }
    }, [deleted, isRefreshing]);

    const handleOpenChange = (open) => {
        // Delete cholakale dialog bondho korte dibe na
        if (!busy) setIsOpen(open);
    };

    const handleDelete = async () => {
        setError("");
        setIsDeleting(true);

        try {
            const { data: tokenData } = await authClient.token();

            const res = await fetch(
                `${process.env.NEXT_PUBLIC_SERVER_URL}/enrolledCourse/${course._id}`,
                {
                    method: "DELETE",
                    headers: {
                        "content-type": "application/json",
                        authorization: `Bearer ${tokenData?.token}`,
                    },
                }
            );

            if (!res.ok) {
                throw new Error(`Delete failed: ${res.status} ${await res.text()}`);
            }

            setDeleted(true);
            startTransition(() => {
                router.refresh();
            });
        } catch (err) {
            console.error(err);
            setError("Delete kora jay ni, abar try koro.");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <AlertDialog isOpen={isOpen} onOpenChange={handleOpenChange}>
            <Button
                variant="danger"
                isDisabled={busy}
                onPress={() => setIsOpen(true)}
                className="flex items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 py-6 px-8 text-sm font-bold text-rose-500 transition hover:bg-rose-500 hover:text-white"
            >
                <HiOutlineTrash className="text-base" /> Delete
            </Button>

            <AlertDialog.Backdrop>
                <AlertDialog.Container>
                    <AlertDialog.Dialog className="sm:max-w-[400px]">
                        <AlertDialog.CloseTrigger isDisabled={busy} />

                        <AlertDialog.Header>
                            <AlertDialog.Icon status="danger" />
                            <AlertDialog.Heading>Delete course permanently?</AlertDialog.Heading>
                        </AlertDialog.Header>

                        <AlertDialog.Body>
                            <p>
                                This will remove <strong>{course.courseTitle}</strong> from your enrolled
                                courses. This action cannot be undone.
                            </p>

                            {busy && (
                                <div className="mt-4 flex items-center gap-3 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-500">
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-rose-200 border-t-rose-500" />
                                    Deleting... page update hocche
                                </div>
                            )}

                            {error && <p className="mt-3 text-sm text-rose-500">{error}</p>}
                        </AlertDialog.Body>

                        <AlertDialog.Footer>
                            <Button slot="close" variant="tertiary" isDisabled={busy}>
                                Cancel
                            </Button>
                            <Button
                                variant="danger"
                                isDisabled={busy}
                                onPress={handleDelete}
                            >
                                {busy ? "Deleting..." : "Delete"}
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    );
}