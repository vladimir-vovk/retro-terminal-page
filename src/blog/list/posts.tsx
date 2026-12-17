import { getBlogPosts } from '../utils'
import { PostPreview } from './post-preview'
import { PostMetaData } from '../types'
import { BLOG_DESCRIPTION as description } from '../constants'
import styles from './posts.module.css'
import { random } from '../utils/array'

export const Posts = async () => {
  const posts = await getBlogPosts()
  const emojies = ['👋', '😻', '🎉', '🥳', '☀️', '🦆', '🦁', '✨', '🎈']
  const greeting = `Hi and welcome to my blog! ${random(emojies)}`

  return (
    <>
      <p className={styles.intro}>
        {greeting}
        <br />
        <span>{description}</span>
      </p>

      {posts.map((post: PostMetaData) => (
        <PostPreview {...post} key={post.slug} />
      ))}
    </>
  )
}
