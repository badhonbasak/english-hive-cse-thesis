import { Helmet } from "react-helmet-async";
import AddCategoryQuiz from "./AddCategoryQuiz";

const AddQuizAdmin: React.FC = () => {
  return (
    <>
      <Helmet>
        <title> Add Quiz | Admin Dashboard | English Hive </title>
      </Helmet>
      <div>
        <AddCategoryQuiz />
      </div>
    </>
  );
};

export default AddQuizAdmin;
