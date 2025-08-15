import { BlogPosts } from 'app/components/posts'
import { Head } from 'next/document'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Vin Jones - The AI Analyst
      </h1>
      <p className="mb-4">
        {`I'm Vin Jones, a technologist focused on the kinds of solutions that enhance the human experience. I spend much of my time debugging code, normalizing data, 
        designing cloud infrastructure diagrams, and perfecting my skills in data analysis. Whether it's implementing new AI models on AWS infrastructure or using tried
        and true machine learning algorithms, I aspire to inspire others through innovative, efficient, and scalable solutions.`}
      </p>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}