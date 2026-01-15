import { CardPost } from "@/components/CardPost";
import logger from "@/logger"
import styles from "@/app/page.module.css"
import Link from 'next/link'
// const post = {
//             "id": 1,
//             "cover": "https://raw.githubusercontent.com/viniciosneves/code-connect-assets/main/posts/introducao-ao-react.png",
//             "title": "Introdução ao React",
//             "slug": "introducao-ao-react",
//             "body": "Neste post, vamos explorar os conceitos básicos do React, uma biblioteca JavaScript para construir interfaces de usuário. Vamos cobrir componentes, JSX e estados.",
//             "markdown": "```javascript\nfunction HelloComponent() {\n  return <h1>Hello, world!</h1>;\n}\n```",
//             "author": {
//                 "id": 101,
//                 "name": "Ana Beatriz",
//                 "username": "anabeatriz_dev",
//                 "avatar": "https://raw.githubusercontent.com/viniciosneves/code-connect-assets/main/authors/anabeatriz_dev.png"
//             }
// }

async function getAllPosts (page) {
  const response = await fetch (`http://localhost:3042/posts?_page=${page}&_per_page=6`) //sem o await o código seguiria sem os dados
  if (!response.ok) {
    logger.error('Ops, alguma coisa correu mal') // se nao é um status 200
    return []
    
  }
  logger.info('Posts obtidos com sucesso!')

  return response.json()
}

export default async function Home({ searchParams }) {
  const currentPage = searchParams?.page || 1

  const { data: posts, prev, next } = await getAllPosts(currentPage) //aguardando resposta do fetch

  return (
      <main className={styles.grid}>
        {posts.map (post=> <CardPost key = { post.id } post = {post} />)}
       <div className={styles.link}>
        {prev && <Link href = {`/?page=${prev}`}>Página anterior</Link>}
        {next && <Link href = {`/?page=${next}`}>Próxima página</Link>}
        </div>
      </main>
      
  );
}
