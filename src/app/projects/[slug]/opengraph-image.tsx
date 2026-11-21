import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

type Params = { slug: string };

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Project preview";

export const generateStaticParams = (): Params[] => projects.map((project) => ({ slug: project.slug }));

const MIME_TYPES: Record<string, string> = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg" };

const loadCover = async (src: string) => {
  const mime = MIME_TYPES[extname(src)];
  if (!mime) return undefined;
  const file = await readFile(join(process.cwd(), "public", src));
  return `data:${mime};base64,${file.toString("base64")}`;
};

const ProjectOpenGraphImage = async ({ params }: { params: Promise<Params> | Params }) => {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return new Response("Not found", { status: 404 });

  const cover = project.cover.kind === "image" ? await loadCover(project.cover.src) : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: 72,
          color: "#f3f4f6",
          fontFamily: "sans-serif",
          background: `radial-gradient(90% 120% at 0% 0%, ${project.accent}55 0%, #0e1015 62%)`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#9ca3af", textTransform: "uppercase" }}>
            {`${project.category} · ${project.year}`}
          </div>
          <div style={{ marginTop: 20, fontSize: 68, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            {project.name}
          </div>
          <div style={{ marginTop: 22, fontSize: 26, lineHeight: 1.4, color: "#c4c8cf" }}>{project.summary}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 32 }}>
            {project.stack.slice(0, 4).map((tech) => (
              <div
                key={tech}
                style={{
                  fontSize: 18,
                  padding: "6px 16px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.18)",
                  color: "#d1d5db",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 40, fontSize: 20, color: "#6b7280" }}>{`${site.name} · almualimi.com`}</div>
        </div>

        {cover ? (
          <img
            src={cover}
            alt=""
            width={440}
            height={300}
            style={{ borderRadius: 24, objectFit: "cover", border: "2px solid rgba(255,255,255,0.12)" }}
          />
        ) : null}
      </div>
    ),
    size,
  );
};

export default ProjectOpenGraphImage;
