"use client"

import { useGetCourses } from "@/features/course/api/use-get-courses"
import CourseList from "@/features/course/components/course-list"
import { userAtom } from "@/store/user"
import { useAtomValue } from "jotai"

export default function AppPage() {
  const user = useAtomValue(userAtom)
  const { data, isPending } = useGetCourses(user?.user_id)

  return (
    <div className="coursePage__wrapper">
      {isPending ? <p>Loading...</p> :
        <>
          <CourseList data={data?.data?.data || []} />
        </>
      }
    </div>
  )
}