import * as React from 'react'
import Layout from '../components/layout/layout'

const NotFound = () => {
  return (
    <Layout pageTitle="Not Found">
      <p>Try the home page or check out some music.</p>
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