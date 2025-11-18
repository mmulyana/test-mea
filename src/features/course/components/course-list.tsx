import Link from "next/link"

export default function CourseList({ data }: { data: any[] }) {
  const typeCourse: Record<number, string> = {
    1: "Free",
    2: "Premium",
    3: "Basic"
  }
  return (
    <>
      <p className="courseList__info">Kelas ({data?.length || 0})</p>
      <div className="courseList__wrapper">
        {data?.map(i => (
          <div key={i.course_id} className="courseList__item">
            <div className="courseList__item__info">
              <div className="courseList__item__info-id">
                {i.course_id}
              </div>
              <div className="courseList__item__info-type">
                {typeCourse[i.type as number]}
              </div>
            </div>
            <img src={i.image} className="courseList__item__img" />
            <div className="courseList__item__title-wrapper">
              <Link href={`/app/${i.course_id}`} className="courseList__item__title">{i.title}</Link>
              <div className="courseList__item__teacher">
                <img src={i?.instructors[0]?.photo} className="courseList__item__teacher-img" />
                <div className="courseList__item__teacher-info">
                  <p className="courseList__item__teacher-name">{i?.instructors[0]?.name}</p>
                  <p className="courseList__item__teacher-position">{i?.instructor_role}</p>
                </div>
              </div>

              <Link href={`/app/${i.course_id}`} className="courseList__item__btn">Lanjut</Link>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}