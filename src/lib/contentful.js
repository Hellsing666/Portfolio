import { createClient } from "contentful";

const client = createClient({
  space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
  accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
});

export const getProjects = async () => {
  const response = await client.getEntries({
    content_type: "projects",
    order: "sys.createdAt",
  });

  return response.items.map((item) => {
    const { title, text, url, github, image } = item.fields;

    return {
      id: item.sys.id,
      title,
      text,
      url: url || "#",
      github: github || null,
      img: image?.fields?.file?.url
        ? `https:${image.fields.file.url}`
        : "https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800",
    };
  });
};
