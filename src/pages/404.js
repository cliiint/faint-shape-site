import * as React from 'react'
import Layout from '../components/layout/layout'
import { Link } from 'gatsby' 

const NotFound = () => {
  return (
    <Layout pageTitle="Not Found">
      <p>Try the <Link to="/">home page</Link> or check out some <Link to="/music">music</Link>.</p>
    </Layout>
  )
}

export const Head = () => {
  return (
    <>
      <title>404 Not Found | Faint Shape</title>
    </>
  )
}

export default NotFound