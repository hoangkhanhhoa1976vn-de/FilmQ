import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import CategoryProvider from "./contexts/CategoryProvider.jsx";
import MovieTypeProvider from "./contexts/MovieTypeProvider.jsx";
import CountryProvider from "./contexts/CountryProvider.jsx";
import MovieProvider from "./contexts/MovieProvider.jsx";
import EpisodeProvider from "./contexts/EpisodeProvider.jsx";
import SectionProvider from "./contexts/SectionProvider.jsx";
import PackageProvider from "./contexts/PackageProvider.jsx";
import FeatureProvider from "./contexts/FeatureProvider.jsx";
import PlanProvider from "./contexts/PlanProvider.jsx";
import AuthorProvider from "./contexts/AuthorProvider.jsx";
import CharacterProvider from "./contexts/CharacterProvider.jsx";
import ActorProvider from "./contexts/ActorProvider.jsx";
import AccountProvider from "./contexts/AccountProvider.jsx";
import AuthProvider from "./contexts/AuthProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <MovieProvider>
        <EpisodeProvider>
          <SectionProvider>
            <PackageProvider>
              <FeatureProvider>
                <PlanProvider>
                  <AuthorProvider>
                    <CharacterProvider>
                      <ActorProvider>
                        <CountryProvider>
                          <MovieTypeProvider>
                            <CategoryProvider>
                              <AccountProvider>
                                <AuthProvider>
                                  <App />
                                </AuthProvider>
                              </AccountProvider>
                            </CategoryProvider>
                          </MovieTypeProvider>
                        </CountryProvider>
                      </ActorProvider>
                    </CharacterProvider>
                  </AuthorProvider>
                </PlanProvider>
              </FeatureProvider>
            </PackageProvider>
          </SectionProvider>
        </EpisodeProvider>
      </MovieProvider>
    </BrowserRouter>
  </StrictMode>,
);
