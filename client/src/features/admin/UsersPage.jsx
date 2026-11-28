import { useCallback, useState } from 'react';
import { getUsers } from '../../api/admin';
import { getAllNominations } from '../../api/nominations';
import { useApiRequest } from '../../hooks/useApiRequest';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { usePageTitle } from '../../hooks/usePageTitle';
import { formatDate } from '../../utils/formatDate';
import AsyncContent from '../../components/AsyncContent';
import DataTable from '../../components/DataTable';
import Drawer from '../../components/Drawer';
import EmptyState from '../../components/EmptyState';
import SearchInput from '../../components/SearchInput';
import DetailList from './DetailList';
import UserNominationsList from './UserNominationsList';

const USERS_PER_PAGE = 10;
const MAX_PAGE_SIZE = 100;

const columns = [
  { key: 'name', header: 'Name', render: (user) => user.name },
  { key: 'email', header: 'Email', render: (user) => user.email },
  {
    key: 'role',
    header: 'Role',
    render: (user) => (user.role === 'admin' ? 'Admin' : 'Member'),
  },
  { key: 'joined', header: 'Joined', render: (user) => formatDate(user.createdAt) },
  { key: 'nominations', header: 'Nominations', render: (user) => user.nominationCount },
];

function SelectedUserNominations({ user }) {
  const fetchUserNominations = useCallback(
    () => getAllNominations({ submittedBy: user._id, limit: MAX_PAGE_SIZE }),
    [user._id],
  );
  const { data, error, isLoading, reload } = useApiRequest(fetchUserNominations);

  return (
    <AsyncContent
      isLoading={isLoading}
      error={error}
      onRetry={reload}
      isEmpty={data?.items.length === 0}
      empty={
        <EmptyState title="No nominations yet" message={`${user.name} hasn't nominated anyone.`} />
      }
    >
      <UserNominationsList nominations={data?.items ?? []} />
    </AsyncContent>
  );
}

export default function UsersPage() {
  usePageTitle('Users');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const debouncedSearch = useDebouncedValue(search);

  const fetchUsers = useCallback(
    () => getUsers({ search: debouncedSearch, page, limit: USERS_PER_PAGE }),
    [debouncedSearch, page],
  );
  const { data, error, isLoading, reload } = useApiRequest(fetchUsers);
  const closeDrawer = useCallback(() => setSelectedUser(null), []);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Users</h1>
          <p>Everyone with an account. Open a user to see the nominations they submitted.</p>
        </div>
      </div>

      <div className="card">
        <div className="toolbar">
          <SearchInput
            id="user-search"
            label="Search users"
            placeholder="Search by name or email…"
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
          />
        </div>

        <AsyncContent
          isLoading={isLoading}
          error={error}
          onRetry={reload}
          isEmpty={data?.items.length === 0}
          empty={
            <EmptyState
              title={debouncedSearch ? 'No users match your search' : 'No users yet'}
              message="Accounts appear here as soon as people register."
            />
          }
        >
          <DataTable
            columns={columns}
            rows={data?.items ?? []}
            getRowKey={(user) => user._id}
            onRowClick={setSelectedUser}
            pagination={data?.pagination}
            onPageChange={setPage}
          />
        </AsyncContent>
      </div>

      <Drawer isOpen={Boolean(selectedUser)} title={selectedUser?.name ?? ''} onClose={closeDrawer}>
        {selectedUser && (
          <>
            <DetailList
              items={[
                { label: 'Email', value: selectedUser.email },
                { label: 'Role', value: selectedUser.role === 'admin' ? 'Admin' : 'Member' },
                { label: 'Joined', value: formatDate(selectedUser.createdAt) },
                { label: 'Nominations', value: String(selectedUser.nominationCount) },
              ]}
            />
            <h3>Nominations submitted</h3>
            <SelectedUserNominations user={selectedUser} />
          </>
        )}
      </Drawer>
    </>
  );
}
