"use client";
import Link from "next/link";
import { useInput, useTextArea } from "../input";
import { useState } from "react";

export default function Home() {
  const inputClasses =
    "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline";
  const [title, Title] = useInput("text");
  const [description, Description] = useInput("text");
  const [language, Language] = useInput("text");
  const [content, Content] = useTextArea();
  const [res, setRes] = useState("");

  const create = async (e: any) => {
    e.preventDefault();
    try {
      const response = await fetch("https://pastey.paas.juke.fr/pastes", {
        method: "POST",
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
      });

      if (response.status !== 201) return setRes(await response.text());

      const { id } = await response.json();
      if (id) return location.assign(`/paste/${id}`);
      return setRes(await response.text());
    } catch (err: any) {
      setRes(err.message);
    }
  };

  return (
    <div>
      <div className="flex justify-center">
        <div className="w-full max-w-xl">
          <form className="bg-white dark:bg-gray-900 shadow-md rounded px-8 pt-6 pb-8 mb-4 mt-4">
            <div className="mb-4">
              <label className="block text-gray-700 dark:text-white text-sm font-bold mb-2">
                Title
              </label>
              {Title}
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 dark:text-white text-sm font-bold mb-2">
                Description
              </label>
              {Description}
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 dark:text-white text-sm font-bold mb-2">
                Language
              </label>
              {Language}
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 dark:text-white text-sm font-bold mb-2">
                Content
              </label>
              {Content}
            </div>
            <div className="flex items-center justify-between">
              <button
                onClick={create}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                type="button"
              >
                Create
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="rounded-b-lg bg-gray-800 ">
        <pre className="scrollbar-none m-0 p-0 ">
          <code className="inline-block text-white p-4 scrolling-touch !whitespace-pre-wrap">
            {res}
          </code>
        </pre>
      </div>
    </div>
  );
}
