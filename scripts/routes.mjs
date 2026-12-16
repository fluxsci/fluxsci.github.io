export const ORIGIN = 'https://fluxsci.org';
// Reviewed publication inventory. Every guide is local and has substantive content.
// An `unlisted` route is built and checked like the rest but stays out of the sitemap, the
// search index and the navigation until it is announced. An article with `outline` gets a page
// outline in its left margin (scripts/docs.mjs, articleOutline).
export const routes = [
  {
    "source": "index.qmd",
    "output": "index.html",
    "url": "/",
    "title": "Flux — A unified scientific workspace"
  },
  {
    "source": "install/index.qmd",
    "output": "install/index.html",
    "url": "/install/",
    "title": "Install Flux",
    "kind": "install"
  },
  {
    "source": "visual-tour/index.qmd",
    "output": "visual-tour/index.html",
    "url": "/visual-tour/",
    "title": "Flux: a visual tour",
    "kind": "article",
    "outline": true,
    "unlisted": true
  },
  {
    "source": "docs/index.qmd",
    "output": "docs/index.html",
    "url": "/docs/",
    "title": "Documentation",
    "kind": "directory"
  },
  {
    "source": "docs/first-project.qmd",
    "output": "docs/first-project.html",
    "url": "/docs/first-project.html",
    "title": "Your first project",
    "kind": "guide"
  },
  {
    "source": "docs/projects-and-files.qmd",
    "output": "docs/projects-and-files.html",
    "url": "/docs/projects-and-files.html",
    "title": "Projects and files",
    "kind": "guide"
  },
  {
    "source": "docs/paper.qmd",
    "output": "docs/paper.html",
    "url": "/docs/paper.html",
    "title": "Paper",
    "kind": "guide"
  },
  {
    "source": "docs/citations-and-figures.qmd",
    "output": "docs/citations-and-figures.html",
    "url": "/docs/citations-and-figures.html",
    "title": "Citations, figures and tables",
    "kind": "guide"
  },
  {
    "source": "docs/writing-tools.qmd",
    "output": "docs/writing-tools.html",
    "url": "/docs/writing-tools.html",
    "title": "Writing tools",
    "kind": "guide"
  },
  {
    "source": "docs/export-documents.qmd",
    "output": "docs/export-documents.html",
    "url": "/docs/export-documents.html",
    "title": "Export documents",
    "kind": "guide"
  },
  {
    "source": "docs/figure.qmd",
    "output": "docs/figure.html",
    "url": "/docs/figure.html",
    "title": "Figure",
    "kind": "guide"
  },
  {
    "source": "docs/plot-gallery.qmd",
    "output": "docs/plot-gallery.html",
    "url": "/docs/plot-gallery.html",
    "title": "Plot gallery and source links",
    "kind": "guide"
  },
  {
    "source": "docs/plot-editing.qmd",
    "output": "docs/plot-editing.html",
    "url": "/docs/plot-editing.html",
    "title": "Edit plot parts and data views",
    "kind": "guide"
  },
  {
    "source": "docs/figure-layout.qmd",
    "output": "docs/figure-layout.html",
    "url": "/docs/figure-layout.html",
    "title": "Layout, drawing and typography",
    "kind": "guide"
  },
  {
    "source": "docs/fluximg.qmd",
    "output": "docs/fluximg.html",
    "url": "/docs/fluximg.html",
    "title": "Scientific images and stacks",
    "kind": "guide"
  },

  {
    "source": "docs/3d-models.qmd",
    "output": "docs/3d-models.html",
    "url": "/docs/3d-models.html",
    "title": "3D models in Flux",
    "kind": "guide"
  },
  {
    "source": "docs/slides.qmd",
    "output": "docs/slides.html",
    "url": "/docs/slides.html",
    "title": "Slides",
    "kind": "guide"
  },
  {
    "source": "docs/animation.qmd",
    "output": "docs/animation.html",
    "url": "/docs/animation.html",
    "title": "Animation and timing",
    "kind": "guide"
  },
  {
    "source": "docs/transforms.qmd",
    "output": "docs/transforms.html",
    "url": "/docs/transforms.html",
    "title": "Transforms and data morphs",
    "kind": "guide"
  },
  {
    "source": "docs/slide-media.qmd",
    "output": "docs/slide-media.html",
    "url": "/docs/slide-media.html",
    "title": "3D and video in slides",
    "kind": "guide"
  },
  {
    "source": "docs/present-and-export.qmd",
    "output": "docs/present-and-export.html",
    "url": "/docs/present-and-export.html",
    "title": "Present and export",
    "kind": "guide"
  },
  {
    "source": "docs/library.qmd",
    "output": "docs/library.html",
    "url": "/docs/library.html",
    "title": "Library",
    "kind": "guide"
  },
  {
    "source": "docs/reader.qmd",
    "output": "docs/reader.html",
    "url": "/docs/reader.html",
    "title": "Reader",
    "kind": "guide"
  },
  {
    "source": "docs/semantic-plots.qmd",
    "output": "docs/semantic-plots.html",
    "url": "/docs/semantic-plots.html",
    "title": "Semantic plots",
    "kind": "guide"
  },
  {
    "source": "docs/dissections.qmd",
    "output": "docs/dissections.html",
    "url": "/docs/dissections.html",
    "title": "Dissections",
    "kind": "guide"
  },
  {
    "source": "docs/connect.qmd",
    "output": "docs/connect.html",
    "url": "/docs/connect.html",
    "title": "Connect an agent",
    "kind": "guide"
  },
  {
    "source": "docs/context.qmd",
    "output": "docs/context.html",
    "url": "/docs/context.html",
    "title": "Context and memory",
    "kind": "guide"
  },
  {
    "source": "docs/comments.qmd",
    "output": "docs/comments.html",
    "url": "/docs/comments.html",
    "title": "Comments and Inbox",
    "kind": "guide"
  },
  {
    "source": "docs/artifact-standard.qmd",
    "output": "docs/artifact-standard.html",
    "url": "/docs/artifact-standard.html",
    "title": "The Flux Artifact Standard",
    "kind": "guide"
  },
  {
    "source": "docs/zotero.qmd",
    "output": "docs/zotero.html",
    "url": "/docs/zotero.html",
    "title": "Zotero",
    "kind": "guide"
  },
  {
    "source": "docs/web-capture.qmd",
    "output": "docs/web-capture.html",
    "url": "/docs/web-capture.html",
    "title": "Web capture",
    "kind": "guide"
  },
  {
    "source": "docs/grobid.qmd",
    "output": "docs/grobid.html",
    "url": "/docs/grobid.html",
    "title": "GROBID",
    "kind": "guide"
  },
  {
    "source": "docs/cli.qmd",
    "output": "docs/cli.html",
    "url": "/docs/cli.html",
    "title": "Command line",
    "kind": "guide"
  },
  {
    "source": "docs/shortcuts.qmd",
    "output": "docs/shortcuts.html",
    "url": "/docs/shortcuts.html",
    "title": "Keyboard shortcuts",
    "kind": "guide"
  },
  {
    "source": "docs/project-layout.qmd",
    "output": "docs/project-layout.html",
    "url": "/docs/project-layout.html",
    "title": "Project layout",
    "kind": "guide"
  },
  {
    "source": "docs/configuration.qmd",
    "output": "docs/configuration.html",
    "url": "/docs/configuration.html",
    "title": "Library and configuration",
    "kind": "guide"
  },
  {
    "source": "docs/lighttable.qmd",
    "output": "docs/lighttable.html",
    "url": "/docs/lighttable.html",
    "title": "Lighttable",
    "kind": "guide"
  },
  {
    "source": "docs/plot-types.qmd",
    "output": "docs/plot-types.html",
    "url": "/docs/plot-types.html",
    "title": "Lines, points and distributions",
    "kind": "guide"
  },
  {
    "source": "docs/images-and-surfaces.qmd",
    "output": "docs/images-and-surfaces.html",
    "url": "/docs/images-and-surfaces.html",
    "title": "Images and surface maps",
    "kind": "guide"
  },
  {
    "source": "docs/signature-plots.qmd",
    "output": "docs/signature-plots.html",
    "url": "/docs/signature-plots.html",
    "title": "Meanmark, fluxbox and hexmatrix",
    "kind": "guide"
  },
  {
    "source": "docs/statistics.qmd",
    "output": "docs/statistics.html",
    "url": "/docs/statistics.html",
    "title": "Statistics and comparison brackets",
    "kind": "guide"
  },
  {
    "source": "docs/colors-and-style.qmd",
    "output": "docs/colors-and-style.html",
    "url": "/docs/colors-and-style.html",
    "title": "Colour and style",
    "kind": "guide"
  },
  {
    "source": "docs/save-and-recipes.qmd",
    "output": "docs/save-and-recipes.html",
    "url": "/docs/save-and-recipes.html",
    "title": "Saving, panels and recipes",
    "kind": "guide"
  },
  {
    "source": "docs/matrices-and-scales.qmd",
    "output": "docs/matrices-and-scales.html",
    "url": "/docs/matrices-and-scales.html",
    "title": "Matrices, contours and colour scales",
    "kind": "guide"
  },
  {
    "source": "docs/3d-plots.qmd",
    "output": "docs/3d-plots.html",
    "url": "/docs/3d-plots.html",
    "title": "3D plots",
    "kind": "guide"
  },
  {
    "source": "docs/plot-format.qmd",
    "output": "docs/plot-format.html",
    "url": "/docs/plot-format.html",
    "title": "Plot format and identity",
    "kind": "guide"
  },
  {
    "source": "docs/fluxplot.qmd",
    "output": "docs/fluxplot.html",
    "url": "/docs/fluxplot.html",
    "title": "fluxplot",
    "kind": "guide"
  },
  {
    "source": "docs/fluxplot-api.qmd",
    "output": "docs/fluxplot-api.html",
    "url": "/docs/fluxplot-api.html",
    "title": "Python API reference",
    "kind": "guide"
  },
  {
    "source": "docs/settings.qmd",
    "output": "docs/settings.html",
    "url": "/docs/settings.html",
    "title": "Settings and setup",
    "kind": "guide"
  },
  {
    "source": "docs/contributing.qmd",
    "output": "docs/contributing.html",
    "url": "/docs/contributing.html",
    "title": "Contributing and support",
    "kind": "guide"
  },
  {
    "source": "docs/visual-credits.qmd",
    "output": "docs/visual-credits.html",
    "url": "/docs/visual-credits.html",
    "title": "Visual and data credits",
    "kind": "guide"
  },
  {
    "source": "docs/commands.qmd",
    "output": "docs/commands.html",
    "url": "/docs/commands.html",
    "title": "CLI and MCP command reference",
    "kind": "guide"
  },
  {
    "source": "404.qmd",
    "output": "404.html",
    "url": "/404.html",
    "title": "Page not found"
  }
];
export const groups = [
  {
    "title": "Start here",
    "id": "start-here",
    "items": [
      {
        "title": "Installation",
        "url": "/install/",
        "description": "Install the app and set up companion tools."
      },
      {
        "title": "Your first project",
        "url": "/docs/first-project.html",
        "description": "Make a plot, compose a figure, write and present."
      },
      {
        "title": "Projects and files",
        "url": "/docs/projects-and-files.html",
        "description": "Understand sources, compositions, saving and sharing."
      }
    ]
  },
  {
    "title": "Writing",
    "id": "writing",
    "items": [
      {
        "title": "Paper",
        "url": "/docs/paper.html",
        "description": "Write and organise documents, with figures and references close at hand."
      },
      {
        "title": "Citations, figures and tables",
        "url": "/docs/citations-and-figures.html",
        "description": "Insert references and scientific content that stay connected as you edit."
      },
      {
        "title": "Writing tools",
        "url": "/docs/writing-tools.html",
        "description": "Adjust the reading surface, fix spelling with on-device suggestions, and manage technical vocabulary."
      },
      {
        "title": "Export documents",
        "url": "/docs/export-documents.html",
        "description": "Choose a file format, apply a journal style, keep citations live in Word, and install what Quarto exports need."
      }
    ]
  },
  {
    "title": "Figures",
    "id": "figures",
    "items": [
      {
        "title": "Figure",
        "url": "/docs/figure.html",
        "description": "Tour the Figure workspace, create and name figures, write captions, export, and find the deeper guides."
      },
      {
        "title": "Plot gallery and source links",
        "url": "/docs/plot-gallery.html",
        "description": "Place plots from the Plots rail or the full gallery at their true size, and keep their sources current."
      },
      {
        "title": "Edit plot parts and data views",
        "url": "/docs/plot-editing.html",
        "description": "Select a series, change its appearance, and adjust axes or colour scales without rerunning the analysis."
      },
      {
        "title": "Layout, drawing and typography",
        "url": "/docs/figure-layout.html",
        "description": "Move, align and arrange panels, resize plots so they reflow, draw sticky connectors, and set type."
      },
      {
        "title": "Scientific images and stacks",
        "url": "/docs/fluximg.html",
        "description": "Place a calibrated fluximg bundle, inspect channels, depth, time and segmented objects, and export linked figure panels."
      },

      {
        "title": "3D models in Flux",
        "url": "/docs/3d-models.html",
        "description": "Import a model, choose its view, and work with named parts, value fields and shape states."
      }
    ]
  },
  {
    "title": "Presentations",
    "id": "presentations",
    "items": [
      {
        "title": "Slides",
        "url": "/docs/slides.html",
        "description": "Build a presentation from the plots and figures in your project: decks, the Plots rail, steps, the Animator and exports that play anywhere."
      },
      {
        "title": "Animation and timing",
        "url": "/docs/animation.html",
        "description": "Reveal the right information at the right moment. Control steps, effects, timing and reusable styles."
      },
      {
        "title": "Transforms and data morphs",
        "url": "/docs/transforms.html",
        "description": "Move, rewrite or resize an object, change a plot’s data or view, or turn one object into another."
      },
      {
        "title": "3D and video in slides",
        "url": "/docs/slide-media.html",
        "description": "Present moving models and video clips with the same step controls as the rest of your talk."
      },
      {
        "title": "Present and export",
        "url": "/docs/present-and-export.html",
        "description": "Rehearse a talk, share an interactive HTML deck, or export PDF, PowerPoint and video."
      }
    ]
  },
  {
    "title": "Reading",
    "id": "reading",
    "items": [
      {
        "title": "Library",
        "url": "/docs/library.html",
        "description": "Collect references and PDFs in a library shared by your projects."
      },
      {
        "title": "Reader",
        "url": "/docs/reader.html",
        "description": "Read PDFs, compare papers, and keep notes attached to their source."
      }
    ]
  },
  {
    "title": "Plotting",
    "id": "plotting",
    "items": [
      {
        "title": "fluxplot",
        "url": "/docs/fluxplot.html",
        "description": "Create plots in Python that stay editable in Flux: a complete example, installation, and the path to more advanced plotting."
      },
      {
        "title": "Semantic plots",
        "url": "/docs/semantic-plots.html",
        "description": "A plot with named parts remains editable after it leaves Python."
      },
      {
        "title": "Dissections",
        "url": "/docs/dissections.html",
        "description": "Keep the supporting panels, statistics and notes one step away from the main plot."
      },
      {
        "title": "Lines, points and distributions",
        "url": "/docs/plot-types.html",
        "description": "Choose a plotting helper, name the series, and keep its parts editable."
      },
      {
        "title": "Images and surface maps",
        "url": "/docs/images-and-surfaces.html",
        "description": "Show calibrated images, channels and projected mesh data alongside ordinary plots."
      },
      {
        "title": "Meanmark, fluxbox and hexmatrix",
        "url": "/docs/signature-plots.html",
        "description": "Show observations, summaries and density with individually named plot parts."
      },
      {
        "title": "Statistics and comparison brackets",
        "url": "/docs/statistics.html",
        "description": "Compute reporting rows with effect sizes and intervals, then attach the same results to a plot."
      },
      {
        "title": "Colour and style",
        "url": "/docs/colors-and-style.html",
        "description": "Choose a theme, keep colours consistent, and define scales that travel with the plot."
      },
      {
        "title": "Saving, panels and recipes",
        "url": "/docs/save-and-recipes.html",
        "description": "Save at a known physical size and record the information needed to regenerate the plot."
      },
      {
        "title": "Matrices, contours and colour scales",
        "url": "/docs/matrices-and-scales.html",
        "description": "Represent a field, define its value-to-colour mapping, and share a scale across panels."
      },
      {
        "title": "3D plots",
        "url": "/docs/3d-plots.html",
        "description": "Build an orbitable scene with named mesh parts, value fields, shape states and a saved view."
      }
    ]
  },
  {
    "title": "Working with AI",
    "id": "working-with-ai",
    "items": [
      {
        "title": "Connect an agent",
        "url": "/docs/connect.html",
        "description": "Connect Claude Code or Codex, check the setup, and start working in a project."
      },
      {
        "title": "Context and memory",
        "url": "/docs/context.html",
        "description": "Give an agent the project background and reusable guidance it needs."
      },
      {
        "title": "Comments and Inbox",
        "url": "/docs/comments.html",
        "description": "Ask questions, leave feedback on the work, and follow replies in one place."
      },
      {
        "title": "The Flux Artifact Standard",
        "url": "/docs/artifact-standard.html",
        "description": "What an agent builds a page to, so that you can read, question and judge it in Flux."
      }
    ]
  },
  {
    "title": "Integrations",
    "id": "integrations",
    "items": [
      {
        "title": "Zotero",
        "url": "/docs/zotero.html",
        "description": "Bring a collection into Flux and keep references connected to Zotero."
      },
      {
        "title": "Web capture",
        "url": "/docs/web-capture.html",
        "description": "Send papers and PDFs from your browser to your Flux library."
      },
      {
        "title": "GROBID",
        "url": "/docs/grobid.html",
        "description": "Extract structured references and metadata from PDFs."
      }
    ]
  },
  {
    "title": "Reference",
    "id": "reference",
    "items": [
      {
        "title": "Command line",
        "url": "/docs/cli.html",
        "description": "Inspect projects, make precise edits, and export work from a terminal."
      },
      {
        "title": "Keyboard shortcuts",
        "url": "/docs/shortcuts.html",
        "description": "Find a command by workspace. On macOS, use Command for Ctrl and Option for Alt unless stated otherwise."
      },
      {
        "title": "Project layout",
        "url": "/docs/project-layout.html",
        "description": "A file-by-file reference for a Flux project."
      },
      {
        "title": "Library and configuration",
        "url": "/docs/configuration.html",
        "description": "Know what belongs to a project and what is shared across your projects."
      },
      {
        "title": "Plot format and identity",
        "url": "/docs/plot-format.html",
        "description": "Understand the files, stable IDs and data contracts used by Flux and other consumers."
      },
      {
        "title": "Python API reference",
        "url": "/docs/fluxplot-api.html",
        "description": "Signatures and behaviour of the public fluxplot plotting, saving, signature-plot, 3D, colour and statistics functions."
      },
      {
        "title": "Settings and setup",
        "url": "/docs/settings.html",
        "description": "Every control in the Settings dialog, section by section: General, Figure, Paper and Corrections, plus where other preferences live."
      },
      {
        "title": "CLI and MCP command reference",
        "url": "/docs/commands.html",
        "description": "The complete Flux command catalog, flags, root resolution, MCP tools and connection protocol."
      }
    ]
  },
  {
    "title": "Around Flux",
    "id": "around-flux",
    "items": [
      {
        "title": "Lighttable",
        "url": "/docs/lighttable.html",
        "description": "Browse and compare sets of images in Flux’s separate visual companion."
      },
      {
        "title": "Contributing and support",
        "url": "/docs/contributing.html",
        "description": "Report an issue, improve the documentation, or work on the Flux and fluxplot source repositories."
      },
      {
        "title": "Visual and data credits",
        "url": "/docs/visual-credits.html",
        "description": "Sources, interpretation and attribution for the scientific figures, native slides and screenshots shown on the Flux website."
      }
    ]
  }
];
