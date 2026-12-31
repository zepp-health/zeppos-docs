/**
 * Swizzled DocVersionBanner to show explicit device-model compatibility
 * guidance for v1.0 and v2 documentation versions.
 */
import React from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import {
  useActivePlugin,
  useDocVersionSuggestions,
  useDocsPreferredVersion,
  useDocsVersion,
} from '@docusaurus/plugin-content-docs/client';
import {ThemeClassNames} from '@docusaurus/theme-common';

function UnreleasedVersionLabel({siteTitle, versionMetadata}) {
  return (
    <Translate
      id="theme.docs.versions.unreleasedVersionLabel"
      description="The label used to tell the user that he's browsing an unreleased doc version"
      values={{
        siteTitle,
        versionLabel: <b>{versionMetadata.label}</b>,
      }}>
      {
        'This is unreleased documentation for {siteTitle} {versionLabel} version.'
      }
    </Translate>
  );
}

function UnmaintainedVersionLabel({siteTitle, versionMetadata}) {
  if (versionMetadata.version === '1.0') {
    return (
      <Translate
        id="theme.docs.versions.v1DeviceBanner"
        description="Banner shown on v1.0 docs clarifying legacy API scope and applicable device models"
        values={{
          versionLabel: <b>{versionMetadata.label}</b>,
        }}>
        {
          'This {versionLabel} documentation (API_LEVEL 1.0, legacy hm* globals) applies to Amazfit GTR 3 / Amazfit GTR 3 Pro / Amazfit GTS 3 / Amazfit Band 7 / Amazfit GTS 4 mini.'
        }
      </Translate>
    );
  }
  if (versionMetadata.version === 'v2') {
    return (
      <Translate
        id="theme.docs.versions.v2DeviceBanner"
        description="Banner shown on v2 docs clarifying legacy API scope and applicable device models"
        values={{
          versionLabel: <b>{versionMetadata.label}</b>,
        }}>
        {
          'The standalone {versionLabel} documentation version is deprecated and kept only for legacy links. The Latest documentation already covers API_LEVEL 2.0+ (@zos/*) content, so read Latest directly.'
        }
      </Translate>
    );
  }
  return (
    <Translate
      id="theme.docs.versions.unmaintainedVersionLabel"
      description="The label used to tell the user that he's browsing an unmaintained doc version"
      values={{
        siteTitle,
        versionLabel: <b>{versionMetadata.label}</b>,
      }}>
      {
        'This is documentation for {siteTitle} {versionLabel}, which is no longer actively maintained.'
      }
    </Translate>
  );
}

const BannerLabelComponents = {
  unreleased: UnreleasedVersionLabel,
  unmaintained: UnmaintainedVersionLabel,
};

function BannerLabel(props) {
  const BannerLabelComponent =
    BannerLabelComponents[props.versionMetadata.banner];
  return <BannerLabelComponent {...props} />;
}

function LatestVersionSuggestionLabel({
  versionMetadata,
  versionLabel,
  to,
  onClick,
}) {
  if (versionMetadata.version === '1.0' || versionMetadata.version === 'v2') {
    return (
      <Translate
        id="theme.docs.versions.v3DeviceSuggestionLabel"
        description="Suggestion linking v1.0/v2 readers to v3+ docs for API_LEVEL 3.0+ (@zos/*) devices"
        values={{
          versionLabel,
          latestVersionLink: (
            <b>
              <Link to={to} onClick={onClick}>
                <Translate
                  id="theme.docs.versions.latestVersionLinkLabel"
                  description="The label used for the latest version suggestion link label">
                  latest version
                </Translate>
              </Link>
            </b>
          ),
        }}>
        {
          'For API_LEVEL 2.0+ (@zos/*) Mini Programs, Watchfaces, and the latest Design Guidelines, see the {latestVersionLink} ({versionLabel}).'
        }
      </Translate>
    );
  }
  return (
    <Translate
      id="theme.docs.versions.latestVersionSuggestionLabel"
      description="The label used to tell the user to check the latest version"
      values={{
        versionLabel,
        latestVersionLink: (
          <b>
            <Link to={to} onClick={onClick}>
              <Translate
                id="theme.docs.versions.latestVersionLinkLabel"
                description="The label used for the latest version suggestion link label">
                latest version
              </Translate>
            </Link>
          </b>
        ),
      }}>
      {
        'For up-to-date documentation, see the {latestVersionLink} ({versionLabel}).'
      }
    </Translate>
  );
}

function DocVersionBannerEnabled({className, versionMetadata}) {
  const {
    siteConfig: {title: siteTitle},
  } = useDocusaurusContext();
  const {pluginId} = useActivePlugin({failfast: true});
  const getVersionMainDoc = (version) =>
    version.docs.find((doc) => doc.id === version.mainDocId);
  const {savePreferredVersionName} = useDocsPreferredVersion(pluginId);
  const {latestDocSuggestion, latestVersionSuggestion} =
    useDocVersionSuggestions(pluginId);
  const latestVersionSuggestedDoc =
    latestDocSuggestion ?? getVersionMainDoc(latestVersionSuggestion);
  return (
    <div
      className={clsx(
        className,
        ThemeClassNames.docs.docVersionBanner,
        'alert alert--warning margin-bottom--md',
      )}
      role="alert">
      <div>
        <BannerLabel siteTitle={siteTitle} versionMetadata={versionMetadata} />
      </div>
      <div className="margin-top--md">
        <LatestVersionSuggestionLabel
          versionMetadata={versionMetadata}
          versionLabel={latestVersionSuggestion.label}
          to={latestVersionSuggestedDoc.path}
          onClick={() => savePreferredVersionName(latestVersionSuggestion.name)}
        />
      </div>
    </div>
  );
}

export default function DocVersionBanner({className}) {
  const versionMetadata = useDocsVersion();
  if (versionMetadata.banner) {
    return (
      <DocVersionBannerEnabled
        className={className}
        versionMetadata={versionMetadata}
      />
    );
  }
  return null;
}
