import {Route, Routes} from "react-router-dom";
import Layout from "./UI/Layout.tsx";
import Home from "./container/Home/Home.tsx";
import ShowDetails from "./container/ShowDetails/ShowDetails";


const App = () => {

  return (
    <>
        <Layout>
            <Routes>
                <Route path='/' element={(<Home/>)}/>
                <Route path='/show/:id' element={<ShowDetails />} />

                <Route path='*' element={(<h1 style={{textAlign: 'center', paddingTop: 140}}
                >Page not found</h1>)}/>
            </Routes>
        </Layout>
    </>
  )
};

export default App
