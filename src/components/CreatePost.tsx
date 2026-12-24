import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { Card, CardBody, Textarea, Button } from "@heroui/react";
import { ImagePlus, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { postServices } from "../services/postServices";

export default function CreatePost() {
  const [body, setBody] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleImage(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) {
      setImage(file);
    }

    e.target.value = "";
  }

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(image);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  async function handlePosting() {
    if (!body.trim() && !image) return;

    setIsLoading(true);
    setError("");

    try {
      const formData = new FormData();

      formData.append("body", body.trim());

      if (image) {
        formData.append("image", image);
      }

      await postServices.createPost(formData);

      navigate("/");
    } catch {
      setError("Failed to create post. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto my-5 bg-white">
      <CardBody className="p-5 gap-4">
        <h1 className="text-xl font-bold text-gray-800">
          Create Post
        </h1>

        <Textarea
          placeholder="What's on your mind?"
          value={body}
          onValueChange={setBody}
          minRows={4}
          variant="bordered"
        />

        {preview && (
          <div className="relative">
            <img
              src={preview}
              alt="Post preview"
              className="w-full max-h-96 object-cover rounded-xl"
            />

            <Button
              isIconOnly
              size="sm"
              className="absolute top-2 right-2"
              onPress={() => setImage(null)}
            >
              <X size={18} />
            </Button>
          </div>
        )}

        <label className="flex items-center gap-2 cursor-pointer text-orange-600">
          <ImagePlus size={22} />
          Add Image

          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImage}
          />
        </label>

        {error && (
          <p className="text-red-500 text-sm">{error}</p>
        )}

        <Button
          color="primary"
          onPress={handlePosting}
          isLoading={isLoading}
          isDisabled={!body.trim() && !image}
        >
          Publish Post
        </Button>
      </CardBody>
    </Card>
  );
}