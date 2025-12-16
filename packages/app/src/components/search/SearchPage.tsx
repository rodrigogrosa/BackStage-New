/*
 * Copyright 2021 The Backstage Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import {
  CatalogIcon,
  Content,
  Header,
  Page,
  useSidebarPinState,
} from '@backstage/core-components';
import { CatalogSearchResultListItem } from '@backstage/plugin-catalog';
import { SearchType } from '@backstage/plugin-search';
import {
  SearchBar,
  SearchFilter,
  SearchPagination,
  SearchResult,
  SearchResultPager,
  useSearch,
} from '@backstage/plugin-search-react';
import { ToolSearchResultListItem } from '@backstage-community/plugin-explore';
import Paper from '@material-ui/core/Paper';
import Grid from '@material-ui/core/Grid';
import { Theme } from '@material-ui/core/styles/createTheme';
import { makeStyles } from '@material-ui/core/styles';
import ExploreIcon from '@material-ui/icons/Explore';

const useStyles = makeStyles((theme: Theme) => ({
  filter: {
    '& + &': {
      marginTop: theme.spacing(2.5),
    },
  },
  filters: {
    padding: theme.spacing(2),
    marginTop: theme.spacing(2),
  },
}));

const SearchPage = () => {
  const classes = useStyles();
  const { isMobile } = useSidebarPinState();
  const { types } = useSearch();

  return (
    <Page themeId="home">
      {!isMobile && <Header title="Busca" />}
      <Content>
        <Grid container direction="row">
          <Grid item xs={12}>
            <SearchBar
              debounceTime={100}
              placeholder="Buscar por serviços, documentação e mais"
            />
          </Grid>
          {!isMobile && (
            <Grid item xs={3}>
              <SearchType.Accordion
                name="Tipo de resultado"
                defaultValue="software-catalog"
                showCounts
                types={[
                  {
                    value: 'software-catalog',
                    name: 'Catálogo de Software',
                    icon: <CatalogIcon />,
                  },
                  {
                    value: 'tools',
                    name: 'Ferramentas',
                    icon: <ExploreIcon />,
                  },
                ]}
              />
              <Paper className={classes.filters}>
                <SearchFilter.Select
                  className={classes.filter}
                  label="Tipo"
                  name="kind"
                  values={[
                    { value: 'Component', label: 'Componente' },
                    { value: 'Template', label: 'Template' },
                  ]}
                />
                <SearchFilter.Select
                  className={classes.filter}
                  label="Ciclo de vida"
                  name="lifecycle"
                  values={[
                    { value: 'experimental', label: 'Experimental' },
                    { value: 'production', label: 'Produção' },
                  ]}
                />
              </Paper>
            </Grid>
          )}
          <Grid item xs>
            <SearchPagination />
            <SearchResult>
              <CatalogSearchResultListItem icon={<CatalogIcon />} />
              <ToolSearchResultListItem icon={<ExploreIcon />} />
            </SearchResult>
            <SearchResultPager />
          </Grid>
        </Grid>
      </Content>
    </Page>
  );
};

export const searchPage = <SearchPage />;
