import React from 'react';
import DocsVersionDropdownNavbarItem from '@theme-original/NavbarItem/DocsVersionDropdownNavbarItem';
import { translate } from '@docusaurus/Translate';

export default function DocsVersionDropdownNavbarItemWrapper(props) {
  const versionGuideItem = {
    label: translate({
      id: 'theme.navbar.versionGuideLink',
      message: 'How to choose version',
      description: 'Link inside the docs version dropdown pointing to the documentation version description page',
    }),
    to: '/docs/intro/version/',
  };

  const dropdownItemsAfter = [
    ...(props.dropdownItemsAfter ?? []),
    {
      type: 'html',
      value: '<hr class="dropdown-separator">',
    },
    versionGuideItem,
  ];

  return (
    <DocsVersionDropdownNavbarItem
      {...props}
      dropdownItemsAfter={dropdownItemsAfter}
    />
  );
}
