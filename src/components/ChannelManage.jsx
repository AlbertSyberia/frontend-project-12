import { Menu, Button } from '@mantine/core';

function ChannelManage({ onDelete, onRename }) {
  return (
    <Menu>
      <Menu.Target>
        <Button variant="subtle" p={4}>&#8744;</Button>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item onClick={onDelete}>Удалить</Menu.Item>
        <Menu.Item onClick={onRename}>Переименовать</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}

export default ChannelManage;
