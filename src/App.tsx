import reactLogo from './assets/react.svg'
import './App.css'
import type { AxiosResponse } from 'axios'
import axios from 'axios'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'

const queryClient = new QueryClient();

type JokeDto = {
  id: number;
  type: string;
  setup: string;
  punchline: string;
}

const JOKE_BASE_URL = "https://official-joke-api.appspot.com/";

class TestApi {
  getJokes(): Promise<AxiosResponse<JokeDto>> {
    return axios.get("/random_joke", { baseURL: JOKE_BASE_URL })
  }
}

const testApi = new TestApi();

const ReloadButton = () => {
  const reloadWindow = () => {
    window.location.reload()
  }

  return (
    <button role='button' onClick={reloadWindow}>перезагрузить страницу</button>
  )
}

const JokeComponent = () => {
  const { data, isError, isLoading, error, refetch } = useQuery({
    queryKey: ["random_joke"],
    queryFn: async () => {
      const response = await testApi.getJokes();
      return response.data;
    },
  })

  if (isError) {
    return (
      <>
        <p>nothing funny is here....</p>
        <p>{error?.message ?? "unexpected error"}</p>
        <ReloadButton />
      </>
    )
  }

  if (isLoading) {
    return (
      <>
        <p>selecting joke....</p>
        <ReloadButton />
      </>
    )
  }

  return (
    <>
      <p>{data?.setup}</p>
      <p>{data?.punchline}</p>
      <button onClick={() => refetch()}>
        click to generate new joke
      </button>
    </>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Axiom Pro Code Example</h1>
      <div className="page">
        <h1>
          Joke Generator
        </h1>
        <JokeComponent />
      </div>
    </QueryClientProvider>
  )
}

export default App
