/** @type {import('@docusaurus/types').PluginModule} */
module.exports = function remoteBlog(context, options) {
  return {
    name: 'remote-blog',

    async loadContent() {
      const listRes = await fetch(`${options.apiBaseUrl}/api/blogs`).then((r) => r.json());
      const blogs = listRes.Blogs ?? [];

      const entries = await Promise.all(
        blogs.map(async (b) => {
          const detailRes = await fetch(
            `${options.apiBaseUrl}/api/blogs/${encodeURIComponent(b._id)}`
          ).then((r) => r.json());

          const full = detailRes.Blog ? detailRes.Blog : detailRes;
          return [b._id, full];
        })
      );

      return {blogs, blogById: Object.fromEntries(entries)};
    },

    async contentLoaded({content, actions}) {
      const {createData, addRoute} = actions;

      const listData = await createData(
        'remote-blog-list.json',
        JSON.stringify(content.blogs)
      );

      addRoute({
        path: '/blog',
        component: '@site/src/pages/remote-blog/index.tsx',
        modules: {blogs: listData},
        exact: true,
      });

      for (const id of Object.keys(content.blogById)) {
        const postData = await createData(
          `remote-blog-${id}.json`,
          JSON.stringify(content.blogById[id])
        );

        addRoute({
          path: `/blog/${id}`,
          component: '@site/src/pages/remote-blog/[id].tsx',
          modules: {blog: postData},
          exact: true,
        });
      }
    },
  };
};