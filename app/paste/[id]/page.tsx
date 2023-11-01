"use client";
import { useEffect, useState } from "react";
import { useInput, useTextArea } from "../../../input";

export default function Login({ params }: { params: { id: string } }) {
  const [title, Title] = useInput("text");
  const [description, Description] = useInput("text");
  const [language, Language] = useInput("text");
  const [content, Content] = useTextArea();
  const [paste, setPaste] = useState("");
  const [res, setRes] = useState("");

  useEffect(() => {
    getPaste();
  }, []);

  const edit = async (e: any) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `https://pastey.paas.juke.fr/pastes/${params.id}`,
        {
          method: "PATCH",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
          body: JSON.stringify({
            title,
            description,
            language,
            content,
          }),
        }
      );

      if (response.status !== 200) return setRes(await response.text());

      const { id } = await response.json();
      if (id) return getPaste();
      return setRes(await response.text());
    } catch (err: any) {
      setRes(err.message);
    }
  };

  const getPaste = async () => {
    try {
      const response = await fetch(
        `https://pastey.paas.juke.fr/pastes/${params.id}`
      );

      if (response.status !== 200) return setRes(await response.text());

      const { title, description, language, content } = await response.json();
      return setPaste(`title: ${title}
description: ${description}
language: ${language}

${content}`);
    } catch (err: any) {
      setPaste(err.message);
    }
  };

  const deletePaste = async (e: any) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `https://pastey.paas.juke.fr/pastes/${params.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );

      if (response.status !== 204) return setRes(await response.text());

      return location.assign("/");
    } catch (err: any) {
      setRes(err.message);
    }
  };

  return (
    <div>
      <div className="flex justify-center mt-6">
        <div className="w-full max-w-6xl">
          <div className="rounded-b-lg bg-gray-800 ">
            <pre className="scrollbar-none m-0 p-0">
              <code className="inline-block p-4 scrolling-touch whitespace-pre-wrap">
                {paste}
              </code>
            </pre>
          </div>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="w-full max-w-xl">
          <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Title
              </label>
              {Title}
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Description
              </label>
              {Description}
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Language
              </label>
              {Language}
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Content
              </label>
              {Content}
            </div>
            <div className="flex items-center justify-between">
              <button
                onClick={edit}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                type="button"
              >
                Update
              </button>
              <button
                onClick={deletePaste}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                type="button"
              >
                Delete
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="rounded-b-lg bg-gray-800 ">
        <pre className="scrollbar-none m-0 p-0 language-html">
          <code className="inline-block p-4 scrolling-touch language-html whitespace-pre-wrap">
            {res}
          </code>
        </pre>
      </div>
    </div>
  );
}
