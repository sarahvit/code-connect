
import styles from './page.module.css';
import logger from "@/logger"
import { remark } from 'remark';
import html from 'remark-html';
import { CardPost } from "@/components/CardPost";
import DOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';


async function getPostBySlug(slug) {
    const url = `http://localhost:3042/posts?slug=${slug}`

    const response = await fetch(url) //sem o await o código seguiria sem os dados

    if (!response.ok) {
        logger.error('Ops, alguma coisa correu mal') // se nao é um status 200
        return {}

    }
    logger.info('Posts obtidos com sucesso!')

    const data = await response.json()

    if (data.length == 0) {

        return {}
    }

    const post = data[0];
    const window = new JSDOM('').window;
    const purify = DOMPurify(window);
    const processedContent = await remark().use(html).process(post.markdown);

    const contentHtml = purify.sanitize(processedContent.toString());

    post.markdown = contentHtml
    return post
}

const PagePost = async ({ params }) => {
    
    const post = await getPostBySlug(params.slug)

    
    return (<div>
      <CardPost post={post} highlight />  
    <h3 className={styles.subtitle}>Código:</h3>
    <div className={styles.code}>
     <div  dangerouslySetInnerHTML={{ __html: post.markdown }} />
     </div>
    </div>)
}

export default PagePost