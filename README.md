# Chengyang Li · 李承阳

[Homepage](https://kevinladlee.github.io/) · [Publications](https://kevinladlee.github.io/publications/) · [Robot Infra](https://kevinladlee.github.io/projects/) · [CV](https://kevinladlee.github.io/cv/)

My academic website covers robot infrastructure, navigation, and motion planning. It includes research papers, open-source tools, and field trials with wheeled and legged robots.

## Content

| Section               | Source                                                                                                    |
| --------------------- | --------------------------------------------------------------------------------------------------------- |
| Biography and contact | [About](_pages/about.md) and [social links](_data/socials.yml)                                            |
| Publications          | [BibTeX](_bibliography/papers.bib) and [previews](assets/img/publication_preview/)                        |
| Robot Infra           | [Overview](_pages/projects.md), [platforms](_includes/robot_platforms.liquid), and [projects](_projects/) |
| News and CV           | [Announcements](_news/) and [CV data](_data/cv.yml)                                                       |

Set `selected={true}` in a paper’s BibTeX entry to feature it on the homepage. The `preview`, `preview_alt`, and optional `preview_video` fields control its image, description, and animation.

## Local preview

Install Ruby 3.3, Bundler 4, Node.js, and ImageMagick. From the repository root, run

```sh
bundle install
bundle exec jekyll serve
```

Open [localhost:4000](http://localhost:4000). To check formatting and internal links, run

```sh
npm ci
npm run check
JEKYLL_ENV=production bundle exec jekyll build
bundle exec ruby script/check-site.rb
```

GitHub Actions builds and checks the site on pull requests. Changes to `main` publish through [GitHub Pages](.github/workflows/jekyll.yml).

Built with [Jekyll](https://jekyllrb.com/) and adapted from the [al-folio](https://github.com/alshedivat/al-folio) theme under the [MIT license](LICENSE).
