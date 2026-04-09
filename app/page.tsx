import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TextGenerator from "./_components/TextGenerator";
import ImageGenerator from "./_components/ImageGenerator";
import ImageAnalyzer from "./_components/ImageAnalyzer";

const Home = () => {
  return (
    <Tabs
      defaultValue="image"
      className="min-w-145 mx-auto flex items-center justify-center mt-20 p-4"
    >
      <TabsList>
        <TabsTrigger value="image">Image analysis</TabsTrigger>
        <TabsTrigger value="text">Ingredient recognition</TabsTrigger>
        <TabsTrigger value="create">Image creator</TabsTrigger>
      </TabsList>
      <TabsContent value="image">
        <ImageAnalyzer />
      </TabsContent>

      <TabsContent value="text">
        <TextGenerator />
      </TabsContent>

      <TabsContent value="create">
        <ImageGenerator />
      </TabsContent>
    </Tabs>
  );
};
export default Home;
