'use client'

import { useGetCourse } from "@/features/course/api/use-get-course"
import { userAtom } from "@/store/user"
import { useAtomValue } from "jotai"
import { useParams } from "next/navigation"
import ReactPlayer from 'react-player'
export default function Detail() {
  const { id } = useParams()


  const user = useAtomValue(userAtom)

  const { data, isPending } = useGetCourse(user?.user_id, id as string)



  return (
    <div className="courseDetail__wrappper">
      {isPending ? <p>loading...</p> : (
        <>
          <p className="courseDetail__title">{data?.data.data?.chapters?.[0]?.lessons[0]?.title}</p>
          {!!data?.data.data?.chapters?.[0]?.lessons[0]?.backup_link ? <iframe className="courseDetail__video"
            src={data?.data.data?.chapters?.[0]?.lessons[0]?.backup_link}>
          </iframe> : <p>Video tidak ditemukan🙏</p>}

          {!!data?.data.data?.chapters?.[0]?.lessons[0]?.backup_link &&
            <div className="courseDetail__action">
              <button className="btn">Sebelumnya</button>
              <button className="btn">Berikutnya</button>
            </div>
          }
        </>
      )}
    </div>
  )
}