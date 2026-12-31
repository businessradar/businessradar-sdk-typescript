// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as Shared from './shared';
import { APIPromise } from '../core/api-promise';
import { NextKey, type NextKeyParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Companies extends APIResource {
  /**
   * ### Register Company (Asynchronous)
   *
   * Register a new company to Business Radar. The main way is the
   * `registration_candidate_id` returned by
   * [GET /companies](/ext/v3/#/ext/ext_v3_companies_list) or
   * [GET /companies/match](/ext/v3/#/ext/ext_v3_companies_match_retrieve);
   * `registration_number` (with `country`) or `primary_name` (with `country`) are
   * also accepted. Once posted, Business Radar processes the request in the
   * background.
   *
   * To check the progress and/or retrieve the final result, you can use the
   * [GET /registrations/{registration_id}](/ext/v3/#/ext/ext_v3_registrations_retrieve)
   * endpoint.
   *
   * If the company is already registered, the existing registration will be
   * returned.
   */
  create(
    body: CompanyCreateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Registration> {
    return this._client.post('/ext/v3/companies', { body, ...options });
  }

  /**
   * ### Retrieve Company Information
   *
   * Fetch detailed information about a specific company using its `external_id`.
   */
  retrieve(externalID: string, options?: RequestOptions): APIPromise<CompanyRetrieveResponse> {
    return this._client.get(path`/ext/v3/companies/${externalID}`, options);
  }

  /**
   * ### Search Companies
   *
   * Search for companies across internal and external databases.
   *
   * - A nonempty `query` with at most one `country` uses Dun & Bradstreet unless a
   *   website domain or additional filters require internal search.
   *
   * - A resolved website domain, multiple countries, no query, or additional filters
   *   (like `portfolio_id`) select internal search. `registration_number`,
   *   `include_annotations`, `page_size`, and `next_key` do not change routing.
   *
   * The results include an `external_id` if the company is already registered in
   * Business Radar, and always a `registration_candidate_id`: register or add a
   * result via [POST /companies](/ext/v3/#/ext/ext_v3_companies_create) using that
   * id.
   *
   * `page_size` defaults to 50 and accepts integers from 1 through 100; invalid
   * sizes or filters raise `ValidationError` (400). Internal results support
   * `next_key` continuation; undecodable cursors raise `ValidationError`. Dun &
   * Bradstreet requests are capped at 50, ignore `next_key`, and return a null
   * cursor with `total_results` equal to the returned result count.
   *
   * Dun & Bradstreet 404 responses become empty results. Its throttling,
   * invalid-input, and connection exceptions propagate, as do internal search
   * errors. Website parsing failures fall back to the supplied URL unchanged.
   *
   * `min_created_at`, `max_created_at`, `min_updated_at` and `max_updated_at` filter
   * on when a company was added or last updated (inclusive, ISO 8601, UTC). They use
   * internal search, sort results by that timestamp, and cannot be combined with
   * `query`.
   */
  list(
    query: CompanyListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<CompanyListResponsesNextKey, CompanyListResponse> {
    return this._client.getAPIList('/ext/v3/companies', NextKey<CompanyListResponse>, { query, ...options });
  }

  /**
   * ### Submit Company Feedback
   *
   * Submit feedback about a specific company. If feedback already exists for the
   * same company and profile, the existing record is updated.
   *
   * Optionally provide a `notification_email` to be notified when the feedback is
   * resolved.
   */
  createFeedback(
    body: CompanyCreateFeedbackParams,
    options?: RequestOptions,
  ): APIPromise<CompanyCreateFeedbackResponse> {
    return this._client.post('/ext/v3/companies/feedback/', { body, ...options });
  }

  /**
   * ### Submit Missing Company Investigation (Asynchronous)
   *
   * Submit a new investigation for a company that could not be found. Once
   * submitted, Business Radar processes the investigation in the background.
   *
   * To check the progress and/or retrieve the final result, you can use the GET
   * endpoint.
   */
  createMissingCompanyInvestigation(
    body: CompanyCreateMissingCompanyInvestigationParams,
    options?: RequestOptions,
  ): APIPromise<CompanyCreateMissingCompanyInvestigationResponse> {
    return this._client.post('/ext/v3/companies/investigations', { body, ...options });
  }

  /**
   * ### List Company Updates
   *
   * Retrieve a list of attribute changes for companies. This allows monitoring how
   * company data has evolved over time.
   */
  listAttributeChanges(
    query: CompanyListAttributeChangesParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<CompanyListAttributeChangesResponsesNextKey, CompanyListAttributeChangesResponse> {
    return this._client.getAPIList(
      '/ext/v3/companies/attribute_changes',
      NextKey<CompanyListAttributeChangesResponse>,
      { query, ...options },
    );
  }

  /**
   * ### Missing Company Investigations
   *
   * List existing investigations or submit a new one for a company that could not be
   * found.
   */
  listMissingCompanyInvestigations(
    query: CompanyListMissingCompanyInvestigationsParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<
    CompanyListMissingCompanyInvestigationsResponsesNextKey,
    CompanyListMissingCompanyInvestigationsResponse
  > {
    return this._client.getAPIList(
      '/ext/v3/companies/investigations',
      NextKey<CompanyListMissingCompanyInvestigationsResponse>,
      { query, ...options },
    );
  }

  /**
   * ### Match a Single Company
   *
   * Resolve a set of identifying details to the single best-matching company.
   *
   * Provide as many identifying details as you have. At least one of `name`,
   * `duns_number`, `registration_number` or `customer_reference` is required, and a
   * `country` must accompany a `name` or `registration_number` lookup. More fields
   * (address, telephone, url, email) yield a more confident match.
   *
   * Matching happens in two stages:
   *
   * - **Internal first.** A `customer_reference` mapped to one of your portfolio
   *   companies, or a `duns_number` we already track, returns that Business Radar
   *   company immediately — no Dun & Bradstreet lookup is performed.
   *
   * - **Dun & Bradstreet fallback.** Otherwise the details are matched against Dun &
   *   Bradstreet's Cleanse Match API and the single best candidate is returned, even
   *   if the company is not yet registered in Business Radar.
   *
   * The result is a company object. `external_id` is set when the company is already
   * tracked in Business Radar and `null` when it only exists at Dun & Bradstreet.
   * Every result also carries a `registration_candidate_id`: register or add it via
   * [POST /companies](/ext/v3/#/ext/ext_v3_companies_create) using that id.
   *
   * Returns `404` when no company can be matched.
   */
  match(
    query: CompanyMatchParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CompanyMatchResponse> {
    return this._client.get('/ext/v3/companies/match/', { query, ...options });
  }

  /**
   * ### Retrieve Missing Company Investigation
   *
   * Fetch details about a specific missing company investigation using its
   * `external_id`.
   */
  retrieveMissingCompanyInvestigation(
    externalID: string,
    options?: RequestOptions,
  ): APIPromise<CompanyRetrieveMissingCompanyInvestigationResponse> {
    return this._client.get(path`/ext/v3/companies/investigations/${externalID}`, options);
  }

  /**
   * ### Retrieve Registration Information
   *
   * Fetch details about a specific company registration request using its
   * `registration_id`.
   */
  retrieveRegistration(registrationID: string, options?: RequestOptions): APIPromise<Registration> {
    return this._client.get(path`/ext/v3/registrations/${registrationID}`, options);
  }
}

export type CompanyListResponsesNextKey = NextKey<CompanyListResponse>;

export type CompanyListAttributeChangesResponsesNextKey = NextKey<CompanyListAttributeChangesResponse>;

export type CompanyListMissingCompanyInvestigationsResponsesNextKey =
  NextKey<CompanyListMissingCompanyInvestigationsResponse>;

export type BlankEnum = '';

/**
 * ### Industry Code
 *
 * Industry classification codes (e.g., NACE, SBI, SIC).
 */
export interface IndustryCode {
  code: string;

  description?: string | null;
}

/**
 * ### Portfolio Company Detail (Simplified)
 *
 * A lightweight data structure for company identification (UUID, DUNS, Name,
 * Country).
 */
export interface PortfolioCompanyDetail {
  /**
   * - `AF` - Afghanistan
   * - `AX` - Aland Islands
   * - `AL` - Albania
   * - `DZ` - Algeria
   * - `AS` - American Samoa
   * - `AD` - Andorra
   * - `AO` - Angola
   * - `AI` - Anguilla
   * - `AQ` - Antarctica
   * - `AG` - Antigua and Barbuda
   * - `AR` - Argentina
   * - `AM` - Armenia
   * - `AW` - Aruba
   * - `AU` - Australia
   * - `AT` - Austria
   * - `AZ` - Azerbaijan
   * - `BS` - Bahamas
   * - `BH` - Bahrain
   * - `BD` - Bangladesh
   * - `BB` - Barbados
   * - `BY` - Belarus
   * - `BE` - Belgium
   * - `BZ` - Belize
   * - `BJ` - Benin
   * - `BM` - Bermuda
   * - `BT` - Bhutan
   * - `BO` - Bolivia
   * - `BQ` - Bonaire
   * - `BA` - Bosnia and Herzegovina
   * - `BW` - Botswana
   * - `BV` - Bouvet Island
   * - `BR` - Brazil
   * - `IO` - British Indian Ocean Territory
   * - `BN` - Brunei Darussalam
   * - `BG` - Bulgaria
   * - `BF` - Burkina Faso
   * - `BI` - Burundi
   * - `CV` - Cabo Verde
   * - `KH` - Cambodia
   * - `CM` - Cameroon
   * - `CA` - Canada
   * - `KY` - Cayman Islands
   * - `CF` - Central African Republic
   * - `TD` - Chad
   * - `CL` - Chile
   * - `CN` - China
   * - `CX` - Christmas Island
   * - `CC` - Cocos Keeling Islands
   * - `CO` - Colombia
   * - `KM` - Comoros
   * - `CG` - Congo
   * - `CD` - Congo Democratic Republic
   * - `CK` - Cook Islands
   * - `CR` - Costa Rica
   * - `CI` - Cote d'Ivoire
   * - `HR` - Croatia
   * - `CU` - Cuba
   * - `CW` - Curacao
   * - `CY` - Cyprus
   * - `CZ` - Czechia
   * - `DK` - Denmark
   * - `DJ` - Djibouti
   * - `DM` - Dominica
   * - `DO` - Dominican Republic
   * - `EC` - Ecuador
   * - `EG` - Egypt
   * - `SV` - El Salvador
   * - `GQ` - Equatorial Guinea
   * - `ER` - Eritrea
   * - `EE` - Estonia
   * - `SZ` - Eswatini
   * - `ET` - Ethiopia
   * - `FK` - Falkland Islands
   * - `FO` - Faroe Islands
   * - `FJ` - Fiji
   * - `FI` - Finland
   * - `FR` - France
   * - `GF` - French Guiana
   * - `PF` - French Polynesia
   * - `TF` - French Southern Territories
   * - `GA` - Gabon
   * - `GM` - Gambia
   * - `GE` - Georgia
   * - `DE` - Germany
   * - `GH` - Ghana
   * - `GI` - Gibraltar
   * - `GR` - Greece
   * - `GL` - Greenland
   * - `GD` - Grenada
   * - `GP` - Guadeloupe
   * - `GU` - Guam
   * - `GT` - Guatemala
   * - `GG` - Guernsey
   * - `GN` - Guinea
   * - `GW` - Guinea-Bissau
   * - `GY` - Guyana
   * - `HT` - Haiti
   * - `HM` - Heard Island and McDonald Islands
   * - `VA` - Holy See
   * - `HN` - Honduras
   * - `HK` - Hong Kong
   * - `HU` - Hungary
   * - `IS` - Iceland
   * - `IN` - India
   * - `ID` - Indonesia
   * - `IR` - Iran (Islamic Republic of)
   * - `IQ` - Iraq
   * - `IE` - Ireland
   * - `IM` - Isle of Man
   * - `IL` - Israel
   * - `IT` - Italy
   * - `JM` - Jamaica
   * - `JP` - Japan
   * - `JE` - Jersey
   * - `JO` - Jordan
   * - `KZ` - Kazakhstan
   * - `KE` - Kenya
   * - `KI` - Kiribati
   * - `KP` - Korea (the Democratic People's Republic of)
   * - `KR` - Korea (the Republic of)
   * - `XK` - Kosovo
   * - `KW` - Kuwait
   * - `KG` - Kyrgyzstan
   * - `LA` - Lao People's Democratic Republic
   * - `LV` - Latvia
   * - `LB` - Lebanon
   * - `LS` - Lesotho
   * - `LR` - Liberia
   * - `LY` - Libya
   * - `LI` - Liechtenstein
   * - `LT` - Lithuania
   * - `LU` - Luxembourg
   * - `MO` - Macao
   * - `MG` - Madagascar
   * - `MW` - Malawi
   * - `MY` - Malaysia
   * - `MV` - Maldives
   * - `ML` - Mali
   * - `MT` - Malta
   * - `MH` - Marshall Islands
   * - `MQ` - Martinique
   * - `MR` - Mauritania
   * - `MU` - Mauritius
   * - `YT` - Mayotte
   * - `MX` - Mexico
   * - `FM` - Micronesia
   * - `MD` - Moldova
   * - `MC` - Monaco
   * - `MN` - Mongolia
   * - `ME` - Montenegro
   * - `MS` - Montserrat
   * - `MA` - Morocco
   * - `MZ` - Mozambique
   * - `MM` - Myanmar
   * - `NA` - Namibia
   * - `NR` - Nauru
   * - `NP` - Nepal
   * - `NL` - Netherlands
   * - `NC` - New Caledonia
   * - `NZ` - New Zealand
   * - `NI` - Nicaragua
   * - `NE` - Niger
   * - `NG` - Nigeria
   * - `NU` - Niue
   * - `NF` - Norfolk Island
   * - `MK` - North Macedonia
   * - `MP` - Northern Mariana Islands
   * - `NO` - Norway
   * - `OM` - Oman
   * - `PK` - Pakistan
   * - `PW` - Palau
   * - `PS` - Palestine, State of
   * - `PA` - Panama
   * - `PG` - Papua New Guinea
   * - `PY` - Paraguay
   * - `PE` - Peru
   * - `PH` - Philippines
   * - `PN` - Pitcairn
   * - `PL` - Poland
   * - `PT` - Portugal
   * - `PR` - Puerto Rico
   * - `QA` - Qatar
   * - `RE` - Réunion
   * - `RO` - Romania
   * - `RU` - Russian Federation
   * - `RW` - Rwanda
   * - `BL` - Saint Barthélemy
   * - `SH` - Saint Helena
   * - `KN` - Saint Kitts and Nevis
   * - `LC` - Saint Lucia
   * - `MF` - Saint Martin
   * - `PM` - Saint Pierre and Miquelon
   * - `VC` - Saint Vincent and the Grenadines
   * - `WS` - Samoa
   * - `SM` - San Marino
   * - `ST` - Sao Tome and Principe
   * - `SA` - Saudi Arabia
   * - `SN` - Senegal
   * - `RS` - Serbia
   * - `SC` - Seychelles
   * - `SL` - Sierra Leone
   * - `SG` - Singapore
   * - `SX` - Sint Maarten
   * - `SK` - Slovakia
   * - `SI` - Slovenia
   * - `SB` - Solomon Islands
   * - `SO` - Somalia
   * - `ZA` - South Africa
   * - `GS` - South Georgia and the South Sandwich Islands
   * - `SS` - South Sudan
   * - `ES` - Spain
   * - `LK` - Sri Lanka
   * - `SD` - Sudan
   * - `SR` - Suriname
   * - `SJ` - Svalbard and Jan Mayen
   * - `SE` - Sweden
   * - `CH` - Switzerland
   * - `SY` - Syrian Arab Republic
   * - `TW` - Taiwan
   * - `TJ` - Tajikistan
   * - `TZ` - Tanzania
   * - `TH` - Thailand
   * - `TL` - Timor-Leste
   * - `TG` - Togo
   * - `TK` - Tokelau
   * - `TO` - Tonga
   * - `TT` - Trinidad and Tobago
   * - `TN` - Tunisia
   * - `TR` - Turkey
   * - `TM` - Turkmenistan
   * - `TC` - Turks and Caicos Islands
   * - `TV` - Tuvalu
   * - `UG` - Uganda
   * - `UA` - Ukraine
   * - `AE` - United Arab Emirates
   * - `GB` - United Kingdom
   * - `UM` - United States Minor Outlying Islands
   * - `US` - United States of America
   * - `UY` - Uruguay
   * - `UZ` - Uzbekistan
   * - `VU` - Vanuatu
   * - `VE` - Venezuela
   * - `VN` - Viet Nam
   * - `VG` - Virgin Islands
   * - `VI` - Virgin Islands
   * - `WF` - Wallis and Futuna
   * - `EH` - Western Sahara
   * - `YE` - Yemen
   * - `ZM` - Zambia
   * - `ZW` - Zimbabwe
   */
  country:
    | 'AF'
    | 'AX'
    | 'AL'
    | 'DZ'
    | 'AS'
    | 'AD'
    | 'AO'
    | 'AI'
    | 'AQ'
    | 'AG'
    | 'AR'
    | 'AM'
    | 'AW'
    | 'AU'
    | 'AT'
    | 'AZ'
    | 'BS'
    | 'BH'
    | 'BD'
    | 'BB'
    | 'BY'
    | 'BE'
    | 'BZ'
    | 'BJ'
    | 'BM'
    | 'BT'
    | 'BO'
    | 'BQ'
    | 'BA'
    | 'BW'
    | 'BV'
    | 'BR'
    | 'IO'
    | 'BN'
    | 'BG'
    | 'BF'
    | 'BI'
    | 'CV'
    | 'KH'
    | 'CM'
    | 'CA'
    | 'KY'
    | 'CF'
    | 'TD'
    | 'CL'
    | 'CN'
    | 'CX'
    | 'CC'
    | 'CO'
    | 'KM'
    | 'CG'
    | 'CD'
    | 'CK'
    | 'CR'
    | 'CI'
    | 'HR'
    | 'CU'
    | 'CW'
    | 'CY'
    | 'CZ'
    | 'DK'
    | 'DJ'
    | 'DM'
    | 'DO'
    | 'EC'
    | 'EG'
    | 'SV'
    | 'GQ'
    | 'ER'
    | 'EE'
    | 'SZ'
    | 'ET'
    | 'FK'
    | 'FO'
    | 'FJ'
    | 'FI'
    | 'FR'
    | 'GF'
    | 'PF'
    | 'TF'
    | 'GA'
    | 'GM'
    | 'GE'
    | 'DE'
    | 'GH'
    | 'GI'
    | 'GR'
    | 'GL'
    | 'GD'
    | 'GP'
    | 'GU'
    | 'GT'
    | 'GG'
    | 'GN'
    | 'GW'
    | 'GY'
    | 'HT'
    | 'HM'
    | 'VA'
    | 'HN'
    | 'HK'
    | 'HU'
    | 'IS'
    | 'IN'
    | 'ID'
    | 'IR'
    | 'IQ'
    | 'IE'
    | 'IM'
    | 'IL'
    | 'IT'
    | 'JM'
    | 'JP'
    | 'JE'
    | 'JO'
    | 'KZ'
    | 'KE'
    | 'KI'
    | 'KP'
    | 'KR'
    | 'XK'
    | 'KW'
    | 'KG'
    | 'LA'
    | 'LV'
    | 'LB'
    | 'LS'
    | 'LR'
    | 'LY'
    | 'LI'
    | 'LT'
    | 'LU'
    | 'MO'
    | 'MG'
    | 'MW'
    | 'MY'
    | 'MV'
    | 'ML'
    | 'MT'
    | 'MH'
    | 'MQ'
    | 'MR'
    | 'MU'
    | 'YT'
    | 'MX'
    | 'FM'
    | 'MD'
    | 'MC'
    | 'MN'
    | 'ME'
    | 'MS'
    | 'MA'
    | 'MZ'
    | 'MM'
    | 'NA'
    | 'NR'
    | 'NP'
    | 'NL'
    | 'NC'
    | 'NZ'
    | 'NI'
    | 'NE'
    | 'NG'
    | 'NU'
    | 'NF'
    | 'MK'
    | 'MP'
    | 'NO'
    | 'OM'
    | 'PK'
    | 'PW'
    | 'PS'
    | 'PA'
    | 'PG'
    | 'PY'
    | 'PE'
    | 'PH'
    | 'PN'
    | 'PL'
    | 'PT'
    | 'PR'
    | 'QA'
    | 'RE'
    | 'RO'
    | 'RU'
    | 'RW'
    | 'BL'
    | 'SH'
    | 'KN'
    | 'LC'
    | 'MF'
    | 'PM'
    | 'VC'
    | 'WS'
    | 'SM'
    | 'ST'
    | 'SA'
    | 'SN'
    | 'RS'
    | 'SC'
    | 'SL'
    | 'SG'
    | 'SX'
    | 'SK'
    | 'SI'
    | 'SB'
    | 'SO'
    | 'ZA'
    | 'GS'
    | 'SS'
    | 'ES'
    | 'LK'
    | 'SD'
    | 'SR'
    | 'SJ'
    | 'SE'
    | 'CH'
    | 'SY'
    | 'TW'
    | 'TJ'
    | 'TZ'
    | 'TH'
    | 'TL'
    | 'TG'
    | 'TK'
    | 'TO'
    | 'TT'
    | 'TN'
    | 'TR'
    | 'TM'
    | 'TC'
    | 'TV'
    | 'UG'
    | 'UA'
    | 'AE'
    | 'GB'
    | 'UM'
    | 'US'
    | 'UY'
    | 'UZ'
    | 'VU'
    | 'VE'
    | 'VN'
    | 'VG'
    | 'VI'
    | 'WF'
    | 'EH'
    | 'YE'
    | 'ZM'
    | 'ZW';

  duns_number: string | null;

  external_id: string;

  name: string;
}

/**
 * ### Company Registration
 *
 * Handles the registration of companies for monitoring. Identify the company with
 * the `registration_candidate_id` from a company search or match result, or by
 * local registration number or name and country.
 */
export interface Registration {
  external_id: string;

  /**
   * Datestamp on when the registration was complete. If failed this is empty.
   */
  finished_at: string | null;

  progress: number;

  /**
   * - `queued_search` - Queued for search
   * - `searching` - Searching for company in registry
   * - `queued_registration` - Queued for registration
   * - `registering` - Registering company
   * - `queued_website_search` - Queued for website search
   * - `searching_website` - Searching for company website
   * - `searching_activity_description` - Generating company activity description
   * - `searching_website_icon` - Searching for company website icon
   * - `searching_directors` - Searching for directors online
   * - `social_search` - Searching for social media websites
   * - `generating_company_description` - Generating company description
   * - `determine_trade_names` - Determining trade names
   * - `searching_news` - Searching for news articles
   * - `processing_news` - Processing news articles
   * - `registered` - Registered
   * - `invalid_input` - Invalid input, please check your input
   * - `permission_denied` - Permission denied, please contact support
   * - `company_not_found` - Company has not been found in Dun and Bradstreet
   *   registry
   * - `expired` - Registration has been pending for too long, expired.
   * - `cancelled` - Registration has been cancelled.
   * - `failed` - Registration has failed, please check the error message
   */
  status:
    | 'queued_search'
    | 'searching'
    | 'queued_registration'
    | 'registering'
    | 'queued_website_search'
    | 'searching_website'
    | 'searching_activity_description'
    | 'searching_website_icon'
    | 'searching_directors'
    | 'social_search'
    | 'generating_company_description'
    | 'determine_trade_names'
    | 'searching_news'
    | 'processing_news'
    | 'registered'
    | 'invalid_input'
    | 'permission_denied'
    | 'company_not_found'
    | 'expired'
    | 'cancelled'
    | 'failed';

  /**
   * Get Registration Status text.
   */
  status_text: string;

  /**
   * ### Portfolio Company Detail (Simplified)
   *
   * A lightweight data structure for company identification (UUID, DUNS, Name,
   * Country).
   */
  company?: PortfolioCompanyDetail | null;

  country?:
    | 'AF'
    | 'AX'
    | 'AL'
    | 'DZ'
    | 'AS'
    | 'AD'
    | 'AO'
    | 'AI'
    | 'AQ'
    | 'AG'
    | 'AR'
    | 'AM'
    | 'AW'
    | 'AU'
    | 'AT'
    | 'AZ'
    | 'BS'
    | 'BH'
    | 'BD'
    | 'BB'
    | 'BY'
    | 'BE'
    | 'BZ'
    | 'BJ'
    | 'BM'
    | 'BT'
    | 'BO'
    | 'BQ'
    | 'BA'
    | 'BW'
    | 'BV'
    | 'BR'
    | 'IO'
    | 'BN'
    | 'BG'
    | 'BF'
    | 'BI'
    | 'CV'
    | 'KH'
    | 'CM'
    | 'CA'
    | 'KY'
    | 'CF'
    | 'TD'
    | 'CL'
    | 'CN'
    | 'CX'
    | 'CC'
    | 'CO'
    | 'KM'
    | 'CG'
    | 'CD'
    | 'CK'
    | 'CR'
    | 'CI'
    | 'HR'
    | 'CU'
    | 'CW'
    | 'CY'
    | 'CZ'
    | 'DK'
    | 'DJ'
    | 'DM'
    | 'DO'
    | 'EC'
    | 'EG'
    | 'SV'
    | 'GQ'
    | 'ER'
    | 'EE'
    | 'SZ'
    | 'ET'
    | 'FK'
    | 'FO'
    | 'FJ'
    | 'FI'
    | 'FR'
    | 'GF'
    | 'PF'
    | 'TF'
    | 'GA'
    | 'GM'
    | 'GE'
    | 'DE'
    | 'GH'
    | 'GI'
    | 'GR'
    | 'GL'
    | 'GD'
    | 'GP'
    | 'GU'
    | 'GT'
    | 'GG'
    | 'GN'
    | 'GW'
    | 'GY'
    | 'HT'
    | 'HM'
    | 'VA'
    | 'HN'
    | 'HK'
    | 'HU'
    | 'IS'
    | 'IN'
    | 'ID'
    | 'IR'
    | 'IQ'
    | 'IE'
    | 'IM'
    | 'IL'
    | 'IT'
    | 'JM'
    | 'JP'
    | 'JE'
    | 'JO'
    | 'KZ'
    | 'KE'
    | 'KI'
    | 'KP'
    | 'KR'
    | 'XK'
    | 'KW'
    | 'KG'
    | 'LA'
    | 'LV'
    | 'LB'
    | 'LS'
    | 'LR'
    | 'LY'
    | 'LI'
    | 'LT'
    | 'LU'
    | 'MO'
    | 'MG'
    | 'MW'
    | 'MY'
    | 'MV'
    | 'ML'
    | 'MT'
    | 'MH'
    | 'MQ'
    | 'MR'
    | 'MU'
    | 'YT'
    | 'MX'
    | 'FM'
    | 'MD'
    | 'MC'
    | 'MN'
    | 'ME'
    | 'MS'
    | 'MA'
    | 'MZ'
    | 'MM'
    | 'NA'
    | 'NR'
    | 'NP'
    | 'NL'
    | 'NC'
    | 'NZ'
    | 'NI'
    | 'NE'
    | 'NG'
    | 'NU'
    | 'NF'
    | 'MK'
    | 'MP'
    | 'NO'
    | 'OM'
    | 'PK'
    | 'PW'
    | 'PS'
    | 'PA'
    | 'PG'
    | 'PY'
    | 'PE'
    | 'PH'
    | 'PN'
    | 'PL'
    | 'PT'
    | 'PR'
    | 'QA'
    | 'RE'
    | 'RO'
    | 'RU'
    | 'RW'
    | 'BL'
    | 'SH'
    | 'KN'
    | 'LC'
    | 'MF'
    | 'PM'
    | 'VC'
    | 'WS'
    | 'SM'
    | 'ST'
    | 'SA'
    | 'SN'
    | 'RS'
    | 'SC'
    | 'SL'
    | 'SG'
    | 'SX'
    | 'SK'
    | 'SI'
    | 'SB'
    | 'SO'
    | 'ZA'
    | 'GS'
    | 'SS'
    | 'ES'
    | 'LK'
    | 'SD'
    | 'SR'
    | 'SJ'
    | 'SE'
    | 'CH'
    | 'SY'
    | 'TW'
    | 'TJ'
    | 'TZ'
    | 'TH'
    | 'TL'
    | 'TG'
    | 'TK'
    | 'TO'
    | 'TT'
    | 'TN'
    | 'TR'
    | 'TM'
    | 'TC'
    | 'TV'
    | 'UG'
    | 'UA'
    | 'AE'
    | 'GB'
    | 'UM'
    | 'US'
    | 'UY'
    | 'UZ'
    | 'VU'
    | 'VE'
    | 'VN'
    | 'VG'
    | 'VI'
    | 'WF'
    | 'EH'
    | 'YE'
    | 'ZM'
    | 'ZW'
    | ''
    | null;

  /**
   * Customer reference for the client to understand relationship.
   */
  customer_reference?: string | null;

  duns_number?: string | null;

  primary_name?: string | null;

  registration_number?: string | null;

  /**
   * With this option enabled a missing company investigation is submitted
   * automatically when the registration cannot be identified, instead of failing
   * with company not found.
   */
  submit_investigation_when_not_identified?: boolean;
}

/**
 * ### Company Registration
 *
 * Handles the registration of companies for monitoring. Identify the company with
 * the `registration_candidate_id` from a company search or match result, or by
 * local registration number or name and country.
 */
export interface RegistrationRequest {
  /**
   * ### Portfolio Company Detail (Simplified)
   *
   * A lightweight data structure for company identification (UUID, DUNS, Name,
   * Country).
   */
  company?: Shared.PortfolioCompanyDetailRequest | null;

  country?:
    | 'AF'
    | 'AX'
    | 'AL'
    | 'DZ'
    | 'AS'
    | 'AD'
    | 'AO'
    | 'AI'
    | 'AQ'
    | 'AG'
    | 'AR'
    | 'AM'
    | 'AW'
    | 'AU'
    | 'AT'
    | 'AZ'
    | 'BS'
    | 'BH'
    | 'BD'
    | 'BB'
    | 'BY'
    | 'BE'
    | 'BZ'
    | 'BJ'
    | 'BM'
    | 'BT'
    | 'BO'
    | 'BQ'
    | 'BA'
    | 'BW'
    | 'BV'
    | 'BR'
    | 'IO'
    | 'BN'
    | 'BG'
    | 'BF'
    | 'BI'
    | 'CV'
    | 'KH'
    | 'CM'
    | 'CA'
    | 'KY'
    | 'CF'
    | 'TD'
    | 'CL'
    | 'CN'
    | 'CX'
    | 'CC'
    | 'CO'
    | 'KM'
    | 'CG'
    | 'CD'
    | 'CK'
    | 'CR'
    | 'CI'
    | 'HR'
    | 'CU'
    | 'CW'
    | 'CY'
    | 'CZ'
    | 'DK'
    | 'DJ'
    | 'DM'
    | 'DO'
    | 'EC'
    | 'EG'
    | 'SV'
    | 'GQ'
    | 'ER'
    | 'EE'
    | 'SZ'
    | 'ET'
    | 'FK'
    | 'FO'
    | 'FJ'
    | 'FI'
    | 'FR'
    | 'GF'
    | 'PF'
    | 'TF'
    | 'GA'
    | 'GM'
    | 'GE'
    | 'DE'
    | 'GH'
    | 'GI'
    | 'GR'
    | 'GL'
    | 'GD'
    | 'GP'
    | 'GU'
    | 'GT'
    | 'GG'
    | 'GN'
    | 'GW'
    | 'GY'
    | 'HT'
    | 'HM'
    | 'VA'
    | 'HN'
    | 'HK'
    | 'HU'
    | 'IS'
    | 'IN'
    | 'ID'
    | 'IR'
    | 'IQ'
    | 'IE'
    | 'IM'
    | 'IL'
    | 'IT'
    | 'JM'
    | 'JP'
    | 'JE'
    | 'JO'
    | 'KZ'
    | 'KE'
    | 'KI'
    | 'KP'
    | 'KR'
    | 'XK'
    | 'KW'
    | 'KG'
    | 'LA'
    | 'LV'
    | 'LB'
    | 'LS'
    | 'LR'
    | 'LY'
    | 'LI'
    | 'LT'
    | 'LU'
    | 'MO'
    | 'MG'
    | 'MW'
    | 'MY'
    | 'MV'
    | 'ML'
    | 'MT'
    | 'MH'
    | 'MQ'
    | 'MR'
    | 'MU'
    | 'YT'
    | 'MX'
    | 'FM'
    | 'MD'
    | 'MC'
    | 'MN'
    | 'ME'
    | 'MS'
    | 'MA'
    | 'MZ'
    | 'MM'
    | 'NA'
    | 'NR'
    | 'NP'
    | 'NL'
    | 'NC'
    | 'NZ'
    | 'NI'
    | 'NE'
    | 'NG'
    | 'NU'
    | 'NF'
    | 'MK'
    | 'MP'
    | 'NO'
    | 'OM'
    | 'PK'
    | 'PW'
    | 'PS'
    | 'PA'
    | 'PG'
    | 'PY'
    | 'PE'
    | 'PH'
    | 'PN'
    | 'PL'
    | 'PT'
    | 'PR'
    | 'QA'
    | 'RE'
    | 'RO'
    | 'RU'
    | 'RW'
    | 'BL'
    | 'SH'
    | 'KN'
    | 'LC'
    | 'MF'
    | 'PM'
    | 'VC'
    | 'WS'
    | 'SM'
    | 'ST'
    | 'SA'
    | 'SN'
    | 'RS'
    | 'SC'
    | 'SL'
    | 'SG'
    | 'SX'
    | 'SK'
    | 'SI'
    | 'SB'
    | 'SO'
    | 'ZA'
    | 'GS'
    | 'SS'
    | 'ES'
    | 'LK'
    | 'SD'
    | 'SR'
    | 'SJ'
    | 'SE'
    | 'CH'
    | 'SY'
    | 'TW'
    | 'TJ'
    | 'TZ'
    | 'TH'
    | 'TL'
    | 'TG'
    | 'TK'
    | 'TO'
    | 'TT'
    | 'TN'
    | 'TR'
    | 'TM'
    | 'TC'
    | 'TV'
    | 'UG'
    | 'UA'
    | 'AE'
    | 'GB'
    | 'UM'
    | 'US'
    | 'UY'
    | 'UZ'
    | 'VU'
    | 'VE'
    | 'VN'
    | 'VG'
    | 'VI'
    | 'WF'
    | 'EH'
    | 'YE'
    | 'ZM'
    | 'ZW'
    | ''
    | null;

  /**
   * Customer reference for the client to understand relationship.
   */
  customer_reference?: string | null;

  duns_number?: string | null;

  primary_name?: string | null;

  registration_number?: string | null;

  /**
   * With this option enabled a missing company investigation is submitted
   * automatically when the registration cannot be identified, instead of failing
   * with company not found.
   */
  submit_investigation_when_not_identified?: boolean;
}

/**
 * ### Company
 *
 * Detailed representation of a company in Business Radar.
 *
 * This data includes: - Basic info (name, country, website) - Identification
 * (DUNS, external ID, registration numbers) - Industry classifications -
 * Geographical data (address, coordinates) - Social and online presence - Summary
 * metrics (article count, etc.) - Corporate linkage (global and domestic ultimate)
 */
export interface CompanyRetrieveResponse {
  /**
   * - `AF` - Afghanistan
   * - `AX` - Aland Islands
   * - `AL` - Albania
   * - `DZ` - Algeria
   * - `AS` - American Samoa
   * - `AD` - Andorra
   * - `AO` - Angola
   * - `AI` - Anguilla
   * - `AQ` - Antarctica
   * - `AG` - Antigua and Barbuda
   * - `AR` - Argentina
   * - `AM` - Armenia
   * - `AW` - Aruba
   * - `AU` - Australia
   * - `AT` - Austria
   * - `AZ` - Azerbaijan
   * - `BS` - Bahamas
   * - `BH` - Bahrain
   * - `BD` - Bangladesh
   * - `BB` - Barbados
   * - `BY` - Belarus
   * - `BE` - Belgium
   * - `BZ` - Belize
   * - `BJ` - Benin
   * - `BM` - Bermuda
   * - `BT` - Bhutan
   * - `BO` - Bolivia
   * - `BQ` - Bonaire
   * - `BA` - Bosnia and Herzegovina
   * - `BW` - Botswana
   * - `BV` - Bouvet Island
   * - `BR` - Brazil
   * - `IO` - British Indian Ocean Territory
   * - `BN` - Brunei Darussalam
   * - `BG` - Bulgaria
   * - `BF` - Burkina Faso
   * - `BI` - Burundi
   * - `CV` - Cabo Verde
   * - `KH` - Cambodia
   * - `CM` - Cameroon
   * - `CA` - Canada
   * - `KY` - Cayman Islands
   * - `CF` - Central African Republic
   * - `TD` - Chad
   * - `CL` - Chile
   * - `CN` - China
   * - `CX` - Christmas Island
   * - `CC` - Cocos Keeling Islands
   * - `CO` - Colombia
   * - `KM` - Comoros
   * - `CG` - Congo
   * - `CD` - Congo Democratic Republic
   * - `CK` - Cook Islands
   * - `CR` - Costa Rica
   * - `CI` - Cote d'Ivoire
   * - `HR` - Croatia
   * - `CU` - Cuba
   * - `CW` - Curacao
   * - `CY` - Cyprus
   * - `CZ` - Czechia
   * - `DK` - Denmark
   * - `DJ` - Djibouti
   * - `DM` - Dominica
   * - `DO` - Dominican Republic
   * - `EC` - Ecuador
   * - `EG` - Egypt
   * - `SV` - El Salvador
   * - `GQ` - Equatorial Guinea
   * - `ER` - Eritrea
   * - `EE` - Estonia
   * - `SZ` - Eswatini
   * - `ET` - Ethiopia
   * - `FK` - Falkland Islands
   * - `FO` - Faroe Islands
   * - `FJ` - Fiji
   * - `FI` - Finland
   * - `FR` - France
   * - `GF` - French Guiana
   * - `PF` - French Polynesia
   * - `TF` - French Southern Territories
   * - `GA` - Gabon
   * - `GM` - Gambia
   * - `GE` - Georgia
   * - `DE` - Germany
   * - `GH` - Ghana
   * - `GI` - Gibraltar
   * - `GR` - Greece
   * - `GL` - Greenland
   * - `GD` - Grenada
   * - `GP` - Guadeloupe
   * - `GU` - Guam
   * - `GT` - Guatemala
   * - `GG` - Guernsey
   * - `GN` - Guinea
   * - `GW` - Guinea-Bissau
   * - `GY` - Guyana
   * - `HT` - Haiti
   * - `HM` - Heard Island and McDonald Islands
   * - `VA` - Holy See
   * - `HN` - Honduras
   * - `HK` - Hong Kong
   * - `HU` - Hungary
   * - `IS` - Iceland
   * - `IN` - India
   * - `ID` - Indonesia
   * - `IR` - Iran (Islamic Republic of)
   * - `IQ` - Iraq
   * - `IE` - Ireland
   * - `IM` - Isle of Man
   * - `IL` - Israel
   * - `IT` - Italy
   * - `JM` - Jamaica
   * - `JP` - Japan
   * - `JE` - Jersey
   * - `JO` - Jordan
   * - `KZ` - Kazakhstan
   * - `KE` - Kenya
   * - `KI` - Kiribati
   * - `KP` - Korea (the Democratic People's Republic of)
   * - `KR` - Korea (the Republic of)
   * - `XK` - Kosovo
   * - `KW` - Kuwait
   * - `KG` - Kyrgyzstan
   * - `LA` - Lao People's Democratic Republic
   * - `LV` - Latvia
   * - `LB` - Lebanon
   * - `LS` - Lesotho
   * - `LR` - Liberia
   * - `LY` - Libya
   * - `LI` - Liechtenstein
   * - `LT` - Lithuania
   * - `LU` - Luxembourg
   * - `MO` - Macao
   * - `MG` - Madagascar
   * - `MW` - Malawi
   * - `MY` - Malaysia
   * - `MV` - Maldives
   * - `ML` - Mali
   * - `MT` - Malta
   * - `MH` - Marshall Islands
   * - `MQ` - Martinique
   * - `MR` - Mauritania
   * - `MU` - Mauritius
   * - `YT` - Mayotte
   * - `MX` - Mexico
   * - `FM` - Micronesia
   * - `MD` - Moldova
   * - `MC` - Monaco
   * - `MN` - Mongolia
   * - `ME` - Montenegro
   * - `MS` - Montserrat
   * - `MA` - Morocco
   * - `MZ` - Mozambique
   * - `MM` - Myanmar
   * - `NA` - Namibia
   * - `NR` - Nauru
   * - `NP` - Nepal
   * - `NL` - Netherlands
   * - `NC` - New Caledonia
   * - `NZ` - New Zealand
   * - `NI` - Nicaragua
   * - `NE` - Niger
   * - `NG` - Nigeria
   * - `NU` - Niue
   * - `NF` - Norfolk Island
   * - `MK` - North Macedonia
   * - `MP` - Northern Mariana Islands
   * - `NO` - Norway
   * - `OM` - Oman
   * - `PK` - Pakistan
   * - `PW` - Palau
   * - `PS` - Palestine, State of
   * - `PA` - Panama
   * - `PG` - Papua New Guinea
   * - `PY` - Paraguay
   * - `PE` - Peru
   * - `PH` - Philippines
   * - `PN` - Pitcairn
   * - `PL` - Poland
   * - `PT` - Portugal
   * - `PR` - Puerto Rico
   * - `QA` - Qatar
   * - `RE` - Réunion
   * - `RO` - Romania
   * - `RU` - Russian Federation
   * - `RW` - Rwanda
   * - `BL` - Saint Barthélemy
   * - `SH` - Saint Helena
   * - `KN` - Saint Kitts and Nevis
   * - `LC` - Saint Lucia
   * - `MF` - Saint Martin
   * - `PM` - Saint Pierre and Miquelon
   * - `VC` - Saint Vincent and the Grenadines
   * - `WS` - Samoa
   * - `SM` - San Marino
   * - `ST` - Sao Tome and Principe
   * - `SA` - Saudi Arabia
   * - `SN` - Senegal
   * - `RS` - Serbia
   * - `SC` - Seychelles
   * - `SL` - Sierra Leone
   * - `SG` - Singapore
   * - `SX` - Sint Maarten
   * - `SK` - Slovakia
   * - `SI` - Slovenia
   * - `SB` - Solomon Islands
   * - `SO` - Somalia
   * - `ZA` - South Africa
   * - `GS` - South Georgia and the South Sandwich Islands
   * - `SS` - South Sudan
   * - `ES` - Spain
   * - `LK` - Sri Lanka
   * - `SD` - Sudan
   * - `SR` - Suriname
   * - `SJ` - Svalbard and Jan Mayen
   * - `SE` - Sweden
   * - `CH` - Switzerland
   * - `SY` - Syrian Arab Republic
   * - `TW` - Taiwan
   * - `TJ` - Tajikistan
   * - `TZ` - Tanzania
   * - `TH` - Thailand
   * - `TL` - Timor-Leste
   * - `TG` - Togo
   * - `TK` - Tokelau
   * - `TO` - Tonga
   * - `TT` - Trinidad and Tobago
   * - `TN` - Tunisia
   * - `TR` - Turkey
   * - `TM` - Turkmenistan
   * - `TC` - Turks and Caicos Islands
   * - `TV` - Tuvalu
   * - `UG` - Uganda
   * - `UA` - Ukraine
   * - `AE` - United Arab Emirates
   * - `GB` - United Kingdom
   * - `UM` - United States Minor Outlying Islands
   * - `US` - United States of America
   * - `UY` - Uruguay
   * - `UZ` - Uzbekistan
   * - `VU` - Vanuatu
   * - `VE` - Venezuela
   * - `VN` - Viet Nam
   * - `VG` - Virgin Islands
   * - `VI` - Virgin Islands
   * - `WF` - Wallis and Futuna
   * - `EH` - Western Sahara
   * - `YE` - Yemen
   * - `ZM` - Zambia
   * - `ZW` - Zimbabwe
   */
  country:
    | 'AF'
    | 'AX'
    | 'AL'
    | 'DZ'
    | 'AS'
    | 'AD'
    | 'AO'
    | 'AI'
    | 'AQ'
    | 'AG'
    | 'AR'
    | 'AM'
    | 'AW'
    | 'AU'
    | 'AT'
    | 'AZ'
    | 'BS'
    | 'BH'
    | 'BD'
    | 'BB'
    | 'BY'
    | 'BE'
    | 'BZ'
    | 'BJ'
    | 'BM'
    | 'BT'
    | 'BO'
    | 'BQ'
    | 'BA'
    | 'BW'
    | 'BV'
    | 'BR'
    | 'IO'
    | 'BN'
    | 'BG'
    | 'BF'
    | 'BI'
    | 'CV'
    | 'KH'
    | 'CM'
    | 'CA'
    | 'KY'
    | 'CF'
    | 'TD'
    | 'CL'
    | 'CN'
    | 'CX'
    | 'CC'
    | 'CO'
    | 'KM'
    | 'CG'
    | 'CD'
    | 'CK'
    | 'CR'
    | 'CI'
    | 'HR'
    | 'CU'
    | 'CW'
    | 'CY'
    | 'CZ'
    | 'DK'
    | 'DJ'
    | 'DM'
    | 'DO'
    | 'EC'
    | 'EG'
    | 'SV'
    | 'GQ'
    | 'ER'
    | 'EE'
    | 'SZ'
    | 'ET'
    | 'FK'
    | 'FO'
    | 'FJ'
    | 'FI'
    | 'FR'
    | 'GF'
    | 'PF'
    | 'TF'
    | 'GA'
    | 'GM'
    | 'GE'
    | 'DE'
    | 'GH'
    | 'GI'
    | 'GR'
    | 'GL'
    | 'GD'
    | 'GP'
    | 'GU'
    | 'GT'
    | 'GG'
    | 'GN'
    | 'GW'
    | 'GY'
    | 'HT'
    | 'HM'
    | 'VA'
    | 'HN'
    | 'HK'
    | 'HU'
    | 'IS'
    | 'IN'
    | 'ID'
    | 'IR'
    | 'IQ'
    | 'IE'
    | 'IM'
    | 'IL'
    | 'IT'
    | 'JM'
    | 'JP'
    | 'JE'
    | 'JO'
    | 'KZ'
    | 'KE'
    | 'KI'
    | 'KP'
    | 'KR'
    | 'XK'
    | 'KW'
    | 'KG'
    | 'LA'
    | 'LV'
    | 'LB'
    | 'LS'
    | 'LR'
    | 'LY'
    | 'LI'
    | 'LT'
    | 'LU'
    | 'MO'
    | 'MG'
    | 'MW'
    | 'MY'
    | 'MV'
    | 'ML'
    | 'MT'
    | 'MH'
    | 'MQ'
    | 'MR'
    | 'MU'
    | 'YT'
    | 'MX'
    | 'FM'
    | 'MD'
    | 'MC'
    | 'MN'
    | 'ME'
    | 'MS'
    | 'MA'
    | 'MZ'
    | 'MM'
    | 'NA'
    | 'NR'
    | 'NP'
    | 'NL'
    | 'NC'
    | 'NZ'
    | 'NI'
    | 'NE'
    | 'NG'
    | 'NU'
    | 'NF'
    | 'MK'
    | 'MP'
    | 'NO'
    | 'OM'
    | 'PK'
    | 'PW'
    | 'PS'
    | 'PA'
    | 'PG'
    | 'PY'
    | 'PE'
    | 'PH'
    | 'PN'
    | 'PL'
    | 'PT'
    | 'PR'
    | 'QA'
    | 'RE'
    | 'RO'
    | 'RU'
    | 'RW'
    | 'BL'
    | 'SH'
    | 'KN'
    | 'LC'
    | 'MF'
    | 'PM'
    | 'VC'
    | 'WS'
    | 'SM'
    | 'ST'
    | 'SA'
    | 'SN'
    | 'RS'
    | 'SC'
    | 'SL'
    | 'SG'
    | 'SX'
    | 'SK'
    | 'SI'
    | 'SB'
    | 'SO'
    | 'ZA'
    | 'GS'
    | 'SS'
    | 'ES'
    | 'LK'
    | 'SD'
    | 'SR'
    | 'SJ'
    | 'SE'
    | 'CH'
    | 'SY'
    | 'TW'
    | 'TJ'
    | 'TZ'
    | 'TH'
    | 'TL'
    | 'TG'
    | 'TK'
    | 'TO'
    | 'TT'
    | 'TN'
    | 'TR'
    | 'TM'
    | 'TC'
    | 'TV'
    | 'UG'
    | 'UA'
    | 'AE'
    | 'GB'
    | 'UM'
    | 'US'
    | 'UY'
    | 'UZ'
    | 'VU'
    | 'VE'
    | 'VN'
    | 'VG'
    | 'VI'
    | 'WF'
    | 'EH'
    | 'YE'
    | 'ZM'
    | 'ZW';

  duns_number: string | null;

  founding_date: string;

  industry_codes: Array<IndustryCode>;

  name: string;

  primary_industry_codes: Array<IndustryCode>;

  registration_numbers: Array<CompanyRetrieveResponse.RegistrationNumber>;

  slug: string;

  /**
   * Get Social Description.
   */
  social_description: string | null;

  /**
   * Get Social Logo.
   */
  social_logo: string | null;

  trade_names: Array<string>;

  address_latitude?: number | null;

  address_longitude?: number | null;

  address_number?: string | null;

  address_phone?: string | null;

  address_place?: string | null;

  address_postal?: string | null;

  address_region?: string | null;

  address_street?: string | null;

  /**
   * Amount of articles available
   */
  article_count?: number;

  domestic_ultimate_duns_number?: string | null;

  domestic_ultimate_name?: string | null;

  external_id?: string;

  global_ultimate_country?:
    | 'AF'
    | 'AX'
    | 'AL'
    | 'DZ'
    | 'AS'
    | 'AD'
    | 'AO'
    | 'AI'
    | 'AQ'
    | 'AG'
    | 'AR'
    | 'AM'
    | 'AW'
    | 'AU'
    | 'AT'
    | 'AZ'
    | 'BS'
    | 'BH'
    | 'BD'
    | 'BB'
    | 'BY'
    | 'BE'
    | 'BZ'
    | 'BJ'
    | 'BM'
    | 'BT'
    | 'BO'
    | 'BQ'
    | 'BA'
    | 'BW'
    | 'BV'
    | 'BR'
    | 'IO'
    | 'BN'
    | 'BG'
    | 'BF'
    | 'BI'
    | 'CV'
    | 'KH'
    | 'CM'
    | 'CA'
    | 'KY'
    | 'CF'
    | 'TD'
    | 'CL'
    | 'CN'
    | 'CX'
    | 'CC'
    | 'CO'
    | 'KM'
    | 'CG'
    | 'CD'
    | 'CK'
    | 'CR'
    | 'CI'
    | 'HR'
    | 'CU'
    | 'CW'
    | 'CY'
    | 'CZ'
    | 'DK'
    | 'DJ'
    | 'DM'
    | 'DO'
    | 'EC'
    | 'EG'
    | 'SV'
    | 'GQ'
    | 'ER'
    | 'EE'
    | 'SZ'
    | 'ET'
    | 'FK'
    | 'FO'
    | 'FJ'
    | 'FI'
    | 'FR'
    | 'GF'
    | 'PF'
    | 'TF'
    | 'GA'
    | 'GM'
    | 'GE'
    | 'DE'
    | 'GH'
    | 'GI'
    | 'GR'
    | 'GL'
    | 'GD'
    | 'GP'
    | 'GU'
    | 'GT'
    | 'GG'
    | 'GN'
    | 'GW'
    | 'GY'
    | 'HT'
    | 'HM'
    | 'VA'
    | 'HN'
    | 'HK'
    | 'HU'
    | 'IS'
    | 'IN'
    | 'ID'
    | 'IR'
    | 'IQ'
    | 'IE'
    | 'IM'
    | 'IL'
    | 'IT'
    | 'JM'
    | 'JP'
    | 'JE'
    | 'JO'
    | 'KZ'
    | 'KE'
    | 'KI'
    | 'KP'
    | 'KR'
    | 'XK'
    | 'KW'
    | 'KG'
    | 'LA'
    | 'LV'
    | 'LB'
    | 'LS'
    | 'LR'
    | 'LY'
    | 'LI'
    | 'LT'
    | 'LU'
    | 'MO'
    | 'MG'
    | 'MW'
    | 'MY'
    | 'MV'
    | 'ML'
    | 'MT'
    | 'MH'
    | 'MQ'
    | 'MR'
    | 'MU'
    | 'YT'
    | 'MX'
    | 'FM'
    | 'MD'
    | 'MC'
    | 'MN'
    | 'ME'
    | 'MS'
    | 'MA'
    | 'MZ'
    | 'MM'
    | 'NA'
    | 'NR'
    | 'NP'
    | 'NL'
    | 'NC'
    | 'NZ'
    | 'NI'
    | 'NE'
    | 'NG'
    | 'NU'
    | 'NF'
    | 'MK'
    | 'MP'
    | 'NO'
    | 'OM'
    | 'PK'
    | 'PW'
    | 'PS'
    | 'PA'
    | 'PG'
    | 'PY'
    | 'PE'
    | 'PH'
    | 'PN'
    | 'PL'
    | 'PT'
    | 'PR'
    | 'QA'
    | 'RE'
    | 'RO'
    | 'RU'
    | 'RW'
    | 'BL'
    | 'SH'
    | 'KN'
    | 'LC'
    | 'MF'
    | 'PM'
    | 'VC'
    | 'WS'
    | 'SM'
    | 'ST'
    | 'SA'
    | 'SN'
    | 'RS'
    | 'SC'
    | 'SL'
    | 'SG'
    | 'SX'
    | 'SK'
    | 'SI'
    | 'SB'
    | 'SO'
    | 'ZA'
    | 'GS'
    | 'SS'
    | 'ES'
    | 'LK'
    | 'SD'
    | 'SR'
    | 'SJ'
    | 'SE'
    | 'CH'
    | 'SY'
    | 'TW'
    | 'TJ'
    | 'TZ'
    | 'TH'
    | 'TL'
    | 'TG'
    | 'TK'
    | 'TO'
    | 'TT'
    | 'TN'
    | 'TR'
    | 'TM'
    | 'TC'
    | 'TV'
    | 'UG'
    | 'UA'
    | 'AE'
    | 'GB'
    | 'UM'
    | 'US'
    | 'UY'
    | 'UZ'
    | 'VU'
    | 'VE'
    | 'VN'
    | 'VG'
    | 'VI'
    | 'WF'
    | 'EH'
    | 'YE'
    | 'ZM'
    | 'ZW'
    | ''
    | null;

  global_ultimate_duns_number?: string | null;

  global_ultimate_name?: string | null;

  /**
   * Indicates whether the company is out of business.
   */
  is_out_of_business?: boolean;

  linkedin_url?: string | null;

  /**
   * @deprecated Deprecated, always 0.
   */
  publication_count?: number;

  /**
   * @deprecated Deprecated, always 0.
   */
  report_count?: number;

  /**
   * @deprecated Deprecated, always null.
   */
  review_average_score?: number | null;

  /**
   * @deprecated Deprecated, always 0.
   */
  review_count?: number;

  ticker_symbol?: string | null;

  website_domain?: string | null;

  /**
   * Icon of the found website
   */
  website_icon_url?: string | null;

  website_url?: string | null;
}

export namespace CompanyRetrieveResponse {
  /**
   * ### Registration Number
   *
   * Company registration numbers, such as Chamber of Commerce (KvK) or VAT numbers.
   */
  export interface RegistrationNumber {
    description: string;

    number: string;

    /**
     * Dun and Bradstreet type code for the source of thisRegistration number.
     */
    type: number;
  }
}

/**
 * ### Universal Company Data
 *
 * Handles company data from both internal and external sources (e.g., Dun &
 * Bradstreet). Provides a unified representation of a company.
 *
 * - **DUNS Number**: Unique 9-digit identifier. - **External ID**: Internal unique
 *   identifier if the company is registered. - **Industry Codes**: List of
 *   industry classifications.
 */
export interface CompanyListResponse {
  address_place: string;

  address_postal: string;

  address_region: string;

  address_street: string;

  country: string;

  duns_number: string | null;

  external_id: string | null;

  industry_codes: Array<CompanyListResponse.IndustryCode>;

  name: string;

  social_logo: string | null;

  website_icon_url: string | null;

  is_out_of_business?: boolean | null;

  /**
   * Reference number for this company. Always present. Pass it as
   * `registration_candidate_id` to POST /companies or POST
   * /portfolios/{id}/companies to register it.
   */
  registration_candidate_id?: string;

  ticker_symbol?: string | null;
}

export namespace CompanyListResponse {
  export interface IndustryCode {
    code: string;

    description: string;
  }
}

/**
 * ### Company Feedback
 *
 * Submit feedback about a specific company, such as outdated information, missing
 * data, or incorrect details.
 */
export interface CompanyCreateFeedbackResponse {
  company: string;

  /**
   * - `NOT_ENOUGH_NEWS` - Not Enough News
   * - `COMPANY_NAME_OUTDATED` - Company Name Outdated
   * - `INCORRECT_COMPANY_WEBSITE` - Incorrect Company Website
   * - `MISSING_REGISTRATION_NUMBER` - Missing Registration Number
   * - `MISSING_TRADE_NAME` - Missing Trade Name
   * - `INCORRECT_TRADE_NAME` - Incorrect Trade Name
   * - `NOT_ENOUGH_REVIEWS` - Not Enough Reviews
   * - `OUTDATED_CORPORATE_LINKAGE` - Outdated Corporate Linkage
   * - `INCORRECT_CORPORATE_LINKAGE` - Incorrect Corporate Linkage
   * - `OTHER` - Other
   */
  feedback_type:
    | 'NOT_ENOUGH_NEWS'
    | 'COMPANY_NAME_OUTDATED'
    | 'INCORRECT_COMPANY_WEBSITE'
    | 'MISSING_REGISTRATION_NUMBER'
    | 'MISSING_TRADE_NAME'
    | 'INCORRECT_TRADE_NAME'
    | 'NOT_ENOUGH_REVIEWS'
    | 'OUTDATED_CORPORATE_LINKAGE'
    | 'INCORRECT_CORPORATE_LINKAGE'
    | 'OTHER';

  comment?: string | null;

  /**
   * Email address to notify when feedback is resolved.
   */
  notification_email?: string | null;

  trade_name?: string | null;
}

/**
 * ### Missing Company Investigation
 *
 * Used to request and track investigations for companies not currently in the
 * database. This is typically used when a search for a company yields no results,
 * allowing users to provide known details for a manual or automated investigation.
 */
export interface CompanyCreateMissingCompanyInvestigationResponse {
  company_external_id: string | null;

  /**
   * - `AF` - Afghanistan
   * - `AX` - Aland Islands
   * - `AL` - Albania
   * - `DZ` - Algeria
   * - `AS` - American Samoa
   * - `AD` - Andorra
   * - `AO` - Angola
   * - `AI` - Anguilla
   * - `AQ` - Antarctica
   * - `AG` - Antigua and Barbuda
   * - `AR` - Argentina
   * - `AM` - Armenia
   * - `AW` - Aruba
   * - `AU` - Australia
   * - `AT` - Austria
   * - `AZ` - Azerbaijan
   * - `BS` - Bahamas
   * - `BH` - Bahrain
   * - `BD` - Bangladesh
   * - `BB` - Barbados
   * - `BY` - Belarus
   * - `BE` - Belgium
   * - `BZ` - Belize
   * - `BJ` - Benin
   * - `BM` - Bermuda
   * - `BT` - Bhutan
   * - `BO` - Bolivia
   * - `BQ` - Bonaire
   * - `BA` - Bosnia and Herzegovina
   * - `BW` - Botswana
   * - `BV` - Bouvet Island
   * - `BR` - Brazil
   * - `IO` - British Indian Ocean Territory
   * - `BN` - Brunei Darussalam
   * - `BG` - Bulgaria
   * - `BF` - Burkina Faso
   * - `BI` - Burundi
   * - `CV` - Cabo Verde
   * - `KH` - Cambodia
   * - `CM` - Cameroon
   * - `CA` - Canada
   * - `KY` - Cayman Islands
   * - `CF` - Central African Republic
   * - `TD` - Chad
   * - `CL` - Chile
   * - `CN` - China
   * - `CX` - Christmas Island
   * - `CC` - Cocos Keeling Islands
   * - `CO` - Colombia
   * - `KM` - Comoros
   * - `CG` - Congo
   * - `CD` - Congo Democratic Republic
   * - `CK` - Cook Islands
   * - `CR` - Costa Rica
   * - `CI` - Cote d'Ivoire
   * - `HR` - Croatia
   * - `CU` - Cuba
   * - `CW` - Curacao
   * - `CY` - Cyprus
   * - `CZ` - Czechia
   * - `DK` - Denmark
   * - `DJ` - Djibouti
   * - `DM` - Dominica
   * - `DO` - Dominican Republic
   * - `EC` - Ecuador
   * - `EG` - Egypt
   * - `SV` - El Salvador
   * - `GQ` - Equatorial Guinea
   * - `ER` - Eritrea
   * - `EE` - Estonia
   * - `SZ` - Eswatini
   * - `ET` - Ethiopia
   * - `FK` - Falkland Islands
   * - `FO` - Faroe Islands
   * - `FJ` - Fiji
   * - `FI` - Finland
   * - `FR` - France
   * - `GF` - French Guiana
   * - `PF` - French Polynesia
   * - `TF` - French Southern Territories
   * - `GA` - Gabon
   * - `GM` - Gambia
   * - `GE` - Georgia
   * - `DE` - Germany
   * - `GH` - Ghana
   * - `GI` - Gibraltar
   * - `GR` - Greece
   * - `GL` - Greenland
   * - `GD` - Grenada
   * - `GP` - Guadeloupe
   * - `GU` - Guam
   * - `GT` - Guatemala
   * - `GG` - Guernsey
   * - `GN` - Guinea
   * - `GW` - Guinea-Bissau
   * - `GY` - Guyana
   * - `HT` - Haiti
   * - `HM` - Heard Island and McDonald Islands
   * - `VA` - Holy See
   * - `HN` - Honduras
   * - `HK` - Hong Kong
   * - `HU` - Hungary
   * - `IS` - Iceland
   * - `IN` - India
   * - `ID` - Indonesia
   * - `IR` - Iran (Islamic Republic of)
   * - `IQ` - Iraq
   * - `IE` - Ireland
   * - `IM` - Isle of Man
   * - `IL` - Israel
   * - `IT` - Italy
   * - `JM` - Jamaica
   * - `JP` - Japan
   * - `JE` - Jersey
   * - `JO` - Jordan
   * - `KZ` - Kazakhstan
   * - `KE` - Kenya
   * - `KI` - Kiribati
   * - `KP` - Korea (the Democratic People's Republic of)
   * - `KR` - Korea (the Republic of)
   * - `XK` - Kosovo
   * - `KW` - Kuwait
   * - `KG` - Kyrgyzstan
   * - `LA` - Lao People's Democratic Republic
   * - `LV` - Latvia
   * - `LB` - Lebanon
   * - `LS` - Lesotho
   * - `LR` - Liberia
   * - `LY` - Libya
   * - `LI` - Liechtenstein
   * - `LT` - Lithuania
   * - `LU` - Luxembourg
   * - `MO` - Macao
   * - `MG` - Madagascar
   * - `MW` - Malawi
   * - `MY` - Malaysia
   * - `MV` - Maldives
   * - `ML` - Mali
   * - `MT` - Malta
   * - `MH` - Marshall Islands
   * - `MQ` - Martinique
   * - `MR` - Mauritania
   * - `MU` - Mauritius
   * - `YT` - Mayotte
   * - `MX` - Mexico
   * - `FM` - Micronesia
   * - `MD` - Moldova
   * - `MC` - Monaco
   * - `MN` - Mongolia
   * - `ME` - Montenegro
   * - `MS` - Montserrat
   * - `MA` - Morocco
   * - `MZ` - Mozambique
   * - `MM` - Myanmar
   * - `NA` - Namibia
   * - `NR` - Nauru
   * - `NP` - Nepal
   * - `NL` - Netherlands
   * - `NC` - New Caledonia
   * - `NZ` - New Zealand
   * - `NI` - Nicaragua
   * - `NE` - Niger
   * - `NG` - Nigeria
   * - `NU` - Niue
   * - `NF` - Norfolk Island
   * - `MK` - North Macedonia
   * - `MP` - Northern Mariana Islands
   * - `NO` - Norway
   * - `OM` - Oman
   * - `PK` - Pakistan
   * - `PW` - Palau
   * - `PS` - Palestine, State of
   * - `PA` - Panama
   * - `PG` - Papua New Guinea
   * - `PY` - Paraguay
   * - `PE` - Peru
   * - `PH` - Philippines
   * - `PN` - Pitcairn
   * - `PL` - Poland
   * - `PT` - Portugal
   * - `PR` - Puerto Rico
   * - `QA` - Qatar
   * - `RE` - Réunion
   * - `RO` - Romania
   * - `RU` - Russian Federation
   * - `RW` - Rwanda
   * - `BL` - Saint Barthélemy
   * - `SH` - Saint Helena
   * - `KN` - Saint Kitts and Nevis
   * - `LC` - Saint Lucia
   * - `MF` - Saint Martin
   * - `PM` - Saint Pierre and Miquelon
   * - `VC` - Saint Vincent and the Grenadines
   * - `WS` - Samoa
   * - `SM` - San Marino
   * - `ST` - Sao Tome and Principe
   * - `SA` - Saudi Arabia
   * - `SN` - Senegal
   * - `RS` - Serbia
   * - `SC` - Seychelles
   * - `SL` - Sierra Leone
   * - `SG` - Singapore
   * - `SX` - Sint Maarten
   * - `SK` - Slovakia
   * - `SI` - Slovenia
   * - `SB` - Solomon Islands
   * - `SO` - Somalia
   * - `ZA` - South Africa
   * - `GS` - South Georgia and the South Sandwich Islands
   * - `SS` - South Sudan
   * - `ES` - Spain
   * - `LK` - Sri Lanka
   * - `SD` - Sudan
   * - `SR` - Suriname
   * - `SJ` - Svalbard and Jan Mayen
   * - `SE` - Sweden
   * - `CH` - Switzerland
   * - `SY` - Syrian Arab Republic
   * - `TW` - Taiwan
   * - `TJ` - Tajikistan
   * - `TZ` - Tanzania
   * - `TH` - Thailand
   * - `TL` - Timor-Leste
   * - `TG` - Togo
   * - `TK` - Tokelau
   * - `TO` - Tonga
   * - `TT` - Trinidad and Tobago
   * - `TN` - Tunisia
   * - `TR` - Turkey
   * - `TM` - Turkmenistan
   * - `TC` - Turks and Caicos Islands
   * - `TV` - Tuvalu
   * - `UG` - Uganda
   * - `UA` - Ukraine
   * - `AE` - United Arab Emirates
   * - `GB` - United Kingdom
   * - `UM` - United States Minor Outlying Islands
   * - `US` - United States of America
   * - `UY` - Uruguay
   * - `UZ` - Uzbekistan
   * - `VU` - Vanuatu
   * - `VE` - Venezuela
   * - `VN` - Viet Nam
   * - `VG` - Virgin Islands
   * - `VI` - Virgin Islands
   * - `WF` - Wallis and Futuna
   * - `EH` - Western Sahara
   * - `YE` - Yemen
   * - `ZM` - Zambia
   * - `ZW` - Zimbabwe
   */
  country:
    | 'AF'
    | 'AX'
    | 'AL'
    | 'DZ'
    | 'AS'
    | 'AD'
    | 'AO'
    | 'AI'
    | 'AQ'
    | 'AG'
    | 'AR'
    | 'AM'
    | 'AW'
    | 'AU'
    | 'AT'
    | 'AZ'
    | 'BS'
    | 'BH'
    | 'BD'
    | 'BB'
    | 'BY'
    | 'BE'
    | 'BZ'
    | 'BJ'
    | 'BM'
    | 'BT'
    | 'BO'
    | 'BQ'
    | 'BA'
    | 'BW'
    | 'BV'
    | 'BR'
    | 'IO'
    | 'BN'
    | 'BG'
    | 'BF'
    | 'BI'
    | 'CV'
    | 'KH'
    | 'CM'
    | 'CA'
    | 'KY'
    | 'CF'
    | 'TD'
    | 'CL'
    | 'CN'
    | 'CX'
    | 'CC'
    | 'CO'
    | 'KM'
    | 'CG'
    | 'CD'
    | 'CK'
    | 'CR'
    | 'CI'
    | 'HR'
    | 'CU'
    | 'CW'
    | 'CY'
    | 'CZ'
    | 'DK'
    | 'DJ'
    | 'DM'
    | 'DO'
    | 'EC'
    | 'EG'
    | 'SV'
    | 'GQ'
    | 'ER'
    | 'EE'
    | 'SZ'
    | 'ET'
    | 'FK'
    | 'FO'
    | 'FJ'
    | 'FI'
    | 'FR'
    | 'GF'
    | 'PF'
    | 'TF'
    | 'GA'
    | 'GM'
    | 'GE'
    | 'DE'
    | 'GH'
    | 'GI'
    | 'GR'
    | 'GL'
    | 'GD'
    | 'GP'
    | 'GU'
    | 'GT'
    | 'GG'
    | 'GN'
    | 'GW'
    | 'GY'
    | 'HT'
    | 'HM'
    | 'VA'
    | 'HN'
    | 'HK'
    | 'HU'
    | 'IS'
    | 'IN'
    | 'ID'
    | 'IR'
    | 'IQ'
    | 'IE'
    | 'IM'
    | 'IL'
    | 'IT'
    | 'JM'
    | 'JP'
    | 'JE'
    | 'JO'
    | 'KZ'
    | 'KE'
    | 'KI'
    | 'KP'
    | 'KR'
    | 'XK'
    | 'KW'
    | 'KG'
    | 'LA'
    | 'LV'
    | 'LB'
    | 'LS'
    | 'LR'
    | 'LY'
    | 'LI'
    | 'LT'
    | 'LU'
    | 'MO'
    | 'MG'
    | 'MW'
    | 'MY'
    | 'MV'
    | 'ML'
    | 'MT'
    | 'MH'
    | 'MQ'
    | 'MR'
    | 'MU'
    | 'YT'
    | 'MX'
    | 'FM'
    | 'MD'
    | 'MC'
    | 'MN'
    | 'ME'
    | 'MS'
    | 'MA'
    | 'MZ'
    | 'MM'
    | 'NA'
    | 'NR'
    | 'NP'
    | 'NL'
    | 'NC'
    | 'NZ'
    | 'NI'
    | 'NE'
    | 'NG'
    | 'NU'
    | 'NF'
    | 'MK'
    | 'MP'
    | 'NO'
    | 'OM'
    | 'PK'
    | 'PW'
    | 'PS'
    | 'PA'
    | 'PG'
    | 'PY'
    | 'PE'
    | 'PH'
    | 'PN'
    | 'PL'
    | 'PT'
    | 'PR'
    | 'QA'
    | 'RE'
    | 'RO'
    | 'RU'
    | 'RW'
    | 'BL'
    | 'SH'
    | 'KN'
    | 'LC'
    | 'MF'
    | 'PM'
    | 'VC'
    | 'WS'
    | 'SM'
    | 'ST'
    | 'SA'
    | 'SN'
    | 'RS'
    | 'SC'
    | 'SL'
    | 'SG'
    | 'SX'
    | 'SK'
    | 'SI'
    | 'SB'
    | 'SO'
    | 'ZA'
    | 'GS'
    | 'SS'
    | 'ES'
    | 'LK'
    | 'SD'
    | 'SR'
    | 'SJ'
    | 'SE'
    | 'CH'
    | 'SY'
    | 'TW'
    | 'TJ'
    | 'TZ'
    | 'TH'
    | 'TL'
    | 'TG'
    | 'TK'
    | 'TO'
    | 'TT'
    | 'TN'
    | 'TR'
    | 'TM'
    | 'TC'
    | 'TV'
    | 'UG'
    | 'UA'
    | 'AE'
    | 'GB'
    | 'UM'
    | 'US'
    | 'UY'
    | 'UZ'
    | 'VU'
    | 'VE'
    | 'VN'
    | 'VG'
    | 'VI'
    | 'WF'
    | 'EH'
    | 'YE'
    | 'ZM'
    | 'ZW';

  /**
   * The date and time when this investigation was created.
   */
  created_at: string;

  external_id: string;

  last_status_update: string;

  /**
   * Official name of the company as registered in legal documents.
   */
  legal_name: string;

  status: string;

  address_number?: string | null;

  /**
   * Phone number should include international code prefix, e.g., +31.
   */
  address_phone?: string | null;

  address_place?: string | null;

  address_postal?: string | null;

  address_region?: string | null;

  address_street?: string | null;

  /**
   * Any additional notes or details about the company.
   */
  description?: string | null;

  /**
   * Name of the primary officer or CEO of the company.
   */
  officer_name?: string | null;

  /**
   * Title or position of the named officer in the company.
   */
  officer_title?: string | null;

  /**
   * Alternate name the company might use in its operations, distinct from the legal
   * name.
   */
  trade_name?: string | null;

  /**
   * Provide the official website of the company if available.
   */
  website_url?: string | null;
}

/**
 * ### Company Attribute Change
 *
 * Tracks changes to specific attributes of a company over time. Used for
 * monitoring updates and maintaining a history of company data.
 */
export interface CompanyListAttributeChangesResponse {
  attribute: string;

  company_external_id: string;

  created_at: string;

  new_value?: string | null;

  old_value?: string | null;
}

/**
 * ### Missing Company Investigation
 *
 * Used to request and track investigations for companies not currently in the
 * database. This is typically used when a search for a company yields no results,
 * allowing users to provide known details for a manual or automated investigation.
 */
export interface CompanyListMissingCompanyInvestigationsResponse {
  company_external_id: string | null;

  /**
   * - `AF` - Afghanistan
   * - `AX` - Aland Islands
   * - `AL` - Albania
   * - `DZ` - Algeria
   * - `AS` - American Samoa
   * - `AD` - Andorra
   * - `AO` - Angola
   * - `AI` - Anguilla
   * - `AQ` - Antarctica
   * - `AG` - Antigua and Barbuda
   * - `AR` - Argentina
   * - `AM` - Armenia
   * - `AW` - Aruba
   * - `AU` - Australia
   * - `AT` - Austria
   * - `AZ` - Azerbaijan
   * - `BS` - Bahamas
   * - `BH` - Bahrain
   * - `BD` - Bangladesh
   * - `BB` - Barbados
   * - `BY` - Belarus
   * - `BE` - Belgium
   * - `BZ` - Belize
   * - `BJ` - Benin
   * - `BM` - Bermuda
   * - `BT` - Bhutan
   * - `BO` - Bolivia
   * - `BQ` - Bonaire
   * - `BA` - Bosnia and Herzegovina
   * - `BW` - Botswana
   * - `BV` - Bouvet Island
   * - `BR` - Brazil
   * - `IO` - British Indian Ocean Territory
   * - `BN` - Brunei Darussalam
   * - `BG` - Bulgaria
   * - `BF` - Burkina Faso
   * - `BI` - Burundi
   * - `CV` - Cabo Verde
   * - `KH` - Cambodia
   * - `CM` - Cameroon
   * - `CA` - Canada
   * - `KY` - Cayman Islands
   * - `CF` - Central African Republic
   * - `TD` - Chad
   * - `CL` - Chile
   * - `CN` - China
   * - `CX` - Christmas Island
   * - `CC` - Cocos Keeling Islands
   * - `CO` - Colombia
   * - `KM` - Comoros
   * - `CG` - Congo
   * - `CD` - Congo Democratic Republic
   * - `CK` - Cook Islands
   * - `CR` - Costa Rica
   * - `CI` - Cote d'Ivoire
   * - `HR` - Croatia
   * - `CU` - Cuba
   * - `CW` - Curacao
   * - `CY` - Cyprus
   * - `CZ` - Czechia
   * - `DK` - Denmark
   * - `DJ` - Djibouti
   * - `DM` - Dominica
   * - `DO` - Dominican Republic
   * - `EC` - Ecuador
   * - `EG` - Egypt
   * - `SV` - El Salvador
   * - `GQ` - Equatorial Guinea
   * - `ER` - Eritrea
   * - `EE` - Estonia
   * - `SZ` - Eswatini
   * - `ET` - Ethiopia
   * - `FK` - Falkland Islands
   * - `FO` - Faroe Islands
   * - `FJ` - Fiji
   * - `FI` - Finland
   * - `FR` - France
   * - `GF` - French Guiana
   * - `PF` - French Polynesia
   * - `TF` - French Southern Territories
   * - `GA` - Gabon
   * - `GM` - Gambia
   * - `GE` - Georgia
   * - `DE` - Germany
   * - `GH` - Ghana
   * - `GI` - Gibraltar
   * - `GR` - Greece
   * - `GL` - Greenland
   * - `GD` - Grenada
   * - `GP` - Guadeloupe
   * - `GU` - Guam
   * - `GT` - Guatemala
   * - `GG` - Guernsey
   * - `GN` - Guinea
   * - `GW` - Guinea-Bissau
   * - `GY` - Guyana
   * - `HT` - Haiti
   * - `HM` - Heard Island and McDonald Islands
   * - `VA` - Holy See
   * - `HN` - Honduras
   * - `HK` - Hong Kong
   * - `HU` - Hungary
   * - `IS` - Iceland
   * - `IN` - India
   * - `ID` - Indonesia
   * - `IR` - Iran (Islamic Republic of)
   * - `IQ` - Iraq
   * - `IE` - Ireland
   * - `IM` - Isle of Man
   * - `IL` - Israel
   * - `IT` - Italy
   * - `JM` - Jamaica
   * - `JP` - Japan
   * - `JE` - Jersey
   * - `JO` - Jordan
   * - `KZ` - Kazakhstan
   * - `KE` - Kenya
   * - `KI` - Kiribati
   * - `KP` - Korea (the Democratic People's Republic of)
   * - `KR` - Korea (the Republic of)
   * - `XK` - Kosovo
   * - `KW` - Kuwait
   * - `KG` - Kyrgyzstan
   * - `LA` - Lao People's Democratic Republic
   * - `LV` - Latvia
   * - `LB` - Lebanon
   * - `LS` - Lesotho
   * - `LR` - Liberia
   * - `LY` - Libya
   * - `LI` - Liechtenstein
   * - `LT` - Lithuania
   * - `LU` - Luxembourg
   * - `MO` - Macao
   * - `MG` - Madagascar
   * - `MW` - Malawi
   * - `MY` - Malaysia
   * - `MV` - Maldives
   * - `ML` - Mali
   * - `MT` - Malta
   * - `MH` - Marshall Islands
   * - `MQ` - Martinique
   * - `MR` - Mauritania
   * - `MU` - Mauritius
   * - `YT` - Mayotte
   * - `MX` - Mexico
   * - `FM` - Micronesia
   * - `MD` - Moldova
   * - `MC` - Monaco
   * - `MN` - Mongolia
   * - `ME` - Montenegro
   * - `MS` - Montserrat
   * - `MA` - Morocco
   * - `MZ` - Mozambique
   * - `MM` - Myanmar
   * - `NA` - Namibia
   * - `NR` - Nauru
   * - `NP` - Nepal
   * - `NL` - Netherlands
   * - `NC` - New Caledonia
   * - `NZ` - New Zealand
   * - `NI` - Nicaragua
   * - `NE` - Niger
   * - `NG` - Nigeria
   * - `NU` - Niue
   * - `NF` - Norfolk Island
   * - `MK` - North Macedonia
   * - `MP` - Northern Mariana Islands
   * - `NO` - Norway
   * - `OM` - Oman
   * - `PK` - Pakistan
   * - `PW` - Palau
   * - `PS` - Palestine, State of
   * - `PA` - Panama
   * - `PG` - Papua New Guinea
   * - `PY` - Paraguay
   * - `PE` - Peru
   * - `PH` - Philippines
   * - `PN` - Pitcairn
   * - `PL` - Poland
   * - `PT` - Portugal
   * - `PR` - Puerto Rico
   * - `QA` - Qatar
   * - `RE` - Réunion
   * - `RO` - Romania
   * - `RU` - Russian Federation
   * - `RW` - Rwanda
   * - `BL` - Saint Barthélemy
   * - `SH` - Saint Helena
   * - `KN` - Saint Kitts and Nevis
   * - `LC` - Saint Lucia
   * - `MF` - Saint Martin
   * - `PM` - Saint Pierre and Miquelon
   * - `VC` - Saint Vincent and the Grenadines
   * - `WS` - Samoa
   * - `SM` - San Marino
   * - `ST` - Sao Tome and Principe
   * - `SA` - Saudi Arabia
   * - `SN` - Senegal
   * - `RS` - Serbia
   * - `SC` - Seychelles
   * - `SL` - Sierra Leone
   * - `SG` - Singapore
   * - `SX` - Sint Maarten
   * - `SK` - Slovakia
   * - `SI` - Slovenia
   * - `SB` - Solomon Islands
   * - `SO` - Somalia
   * - `ZA` - South Africa
   * - `GS` - South Georgia and the South Sandwich Islands
   * - `SS` - South Sudan
   * - `ES` - Spain
   * - `LK` - Sri Lanka
   * - `SD` - Sudan
   * - `SR` - Suriname
   * - `SJ` - Svalbard and Jan Mayen
   * - `SE` - Sweden
   * - `CH` - Switzerland
   * - `SY` - Syrian Arab Republic
   * - `TW` - Taiwan
   * - `TJ` - Tajikistan
   * - `TZ` - Tanzania
   * - `TH` - Thailand
   * - `TL` - Timor-Leste
   * - `TG` - Togo
   * - `TK` - Tokelau
   * - `TO` - Tonga
   * - `TT` - Trinidad and Tobago
   * - `TN` - Tunisia
   * - `TR` - Turkey
   * - `TM` - Turkmenistan
   * - `TC` - Turks and Caicos Islands
   * - `TV` - Tuvalu
   * - `UG` - Uganda
   * - `UA` - Ukraine
   * - `AE` - United Arab Emirates
   * - `GB` - United Kingdom
   * - `UM` - United States Minor Outlying Islands
   * - `US` - United States of America
   * - `UY` - Uruguay
   * - `UZ` - Uzbekistan
   * - `VU` - Vanuatu
   * - `VE` - Venezuela
   * - `VN` - Viet Nam
   * - `VG` - Virgin Islands
   * - `VI` - Virgin Islands
   * - `WF` - Wallis and Futuna
   * - `EH` - Western Sahara
   * - `YE` - Yemen
   * - `ZM` - Zambia
   * - `ZW` - Zimbabwe
   */
  country:
    | 'AF'
    | 'AX'
    | 'AL'
    | 'DZ'
    | 'AS'
    | 'AD'
    | 'AO'
    | 'AI'
    | 'AQ'
    | 'AG'
    | 'AR'
    | 'AM'
    | 'AW'
    | 'AU'
    | 'AT'
    | 'AZ'
    | 'BS'
    | 'BH'
    | 'BD'
    | 'BB'
    | 'BY'
    | 'BE'
    | 'BZ'
    | 'BJ'
    | 'BM'
    | 'BT'
    | 'BO'
    | 'BQ'
    | 'BA'
    | 'BW'
    | 'BV'
    | 'BR'
    | 'IO'
    | 'BN'
    | 'BG'
    | 'BF'
    | 'BI'
    | 'CV'
    | 'KH'
    | 'CM'
    | 'CA'
    | 'KY'
    | 'CF'
    | 'TD'
    | 'CL'
    | 'CN'
    | 'CX'
    | 'CC'
    | 'CO'
    | 'KM'
    | 'CG'
    | 'CD'
    | 'CK'
    | 'CR'
    | 'CI'
    | 'HR'
    | 'CU'
    | 'CW'
    | 'CY'
    | 'CZ'
    | 'DK'
    | 'DJ'
    | 'DM'
    | 'DO'
    | 'EC'
    | 'EG'
    | 'SV'
    | 'GQ'
    | 'ER'
    | 'EE'
    | 'SZ'
    | 'ET'
    | 'FK'
    | 'FO'
    | 'FJ'
    | 'FI'
    | 'FR'
    | 'GF'
    | 'PF'
    | 'TF'
    | 'GA'
    | 'GM'
    | 'GE'
    | 'DE'
    | 'GH'
    | 'GI'
    | 'GR'
    | 'GL'
    | 'GD'
    | 'GP'
    | 'GU'
    | 'GT'
    | 'GG'
    | 'GN'
    | 'GW'
    | 'GY'
    | 'HT'
    | 'HM'
    | 'VA'
    | 'HN'
    | 'HK'
    | 'HU'
    | 'IS'
    | 'IN'
    | 'ID'
    | 'IR'
    | 'IQ'
    | 'IE'
    | 'IM'
    | 'IL'
    | 'IT'
    | 'JM'
    | 'JP'
    | 'JE'
    | 'JO'
    | 'KZ'
    | 'KE'
    | 'KI'
    | 'KP'
    | 'KR'
    | 'XK'
    | 'KW'
    | 'KG'
    | 'LA'
    | 'LV'
    | 'LB'
    | 'LS'
    | 'LR'
    | 'LY'
    | 'LI'
    | 'LT'
    | 'LU'
    | 'MO'
    | 'MG'
    | 'MW'
    | 'MY'
    | 'MV'
    | 'ML'
    | 'MT'
    | 'MH'
    | 'MQ'
    | 'MR'
    | 'MU'
    | 'YT'
    | 'MX'
    | 'FM'
    | 'MD'
    | 'MC'
    | 'MN'
    | 'ME'
    | 'MS'
    | 'MA'
    | 'MZ'
    | 'MM'
    | 'NA'
    | 'NR'
    | 'NP'
    | 'NL'
    | 'NC'
    | 'NZ'
    | 'NI'
    | 'NE'
    | 'NG'
    | 'NU'
    | 'NF'
    | 'MK'
    | 'MP'
    | 'NO'
    | 'OM'
    | 'PK'
    | 'PW'
    | 'PS'
    | 'PA'
    | 'PG'
    | 'PY'
    | 'PE'
    | 'PH'
    | 'PN'
    | 'PL'
    | 'PT'
    | 'PR'
    | 'QA'
    | 'RE'
    | 'RO'
    | 'RU'
    | 'RW'
    | 'BL'
    | 'SH'
    | 'KN'
    | 'LC'
    | 'MF'
    | 'PM'
    | 'VC'
    | 'WS'
    | 'SM'
    | 'ST'
    | 'SA'
    | 'SN'
    | 'RS'
    | 'SC'
    | 'SL'
    | 'SG'
    | 'SX'
    | 'SK'
    | 'SI'
    | 'SB'
    | 'SO'
    | 'ZA'
    | 'GS'
    | 'SS'
    | 'ES'
    | 'LK'
    | 'SD'
    | 'SR'
    | 'SJ'
    | 'SE'
    | 'CH'
    | 'SY'
    | 'TW'
    | 'TJ'
    | 'TZ'
    | 'TH'
    | 'TL'
    | 'TG'
    | 'TK'
    | 'TO'
    | 'TT'
    | 'TN'
    | 'TR'
    | 'TM'
    | 'TC'
    | 'TV'
    | 'UG'
    | 'UA'
    | 'AE'
    | 'GB'
    | 'UM'
    | 'US'
    | 'UY'
    | 'UZ'
    | 'VU'
    | 'VE'
    | 'VN'
    | 'VG'
    | 'VI'
    | 'WF'
    | 'EH'
    | 'YE'
    | 'ZM'
    | 'ZW';

  /**
   * The date and time when this investigation was created.
   */
  created_at: string;

  external_id: string;

  last_status_update: string;

  /**
   * Official name of the company as registered in legal documents.
   */
  legal_name: string;

  status: string;

  address_number?: string | null;

  /**
   * Phone number should include international code prefix, e.g., +31.
   */
  address_phone?: string | null;

  address_place?: string | null;

  address_postal?: string | null;

  address_region?: string | null;

  address_street?: string | null;

  /**
   * Any additional notes or details about the company.
   */
  description?: string | null;

  /**
   * Name of the primary officer or CEO of the company.
   */
  officer_name?: string | null;

  /**
   * Title or position of the named officer in the company.
   */
  officer_title?: string | null;

  /**
   * Alternate name the company might use in its operations, distinct from the legal
   * name.
   */
  trade_name?: string | null;

  /**
   * Provide the official website of the company if available.
   */
  website_url?: string | null;
}

/**
 * ### Universal Company Data
 *
 * Handles company data from both internal and external sources (e.g., Dun &
 * Bradstreet). Provides a unified representation of a company.
 *
 * - **DUNS Number**: Unique 9-digit identifier. - **External ID**: Internal unique
 *   identifier if the company is registered. - **Industry Codes**: List of
 *   industry classifications.
 */
export interface CompanyMatchResponse {
  address_place: string;

  address_postal: string;

  address_region: string;

  address_street: string;

  country: string;

  duns_number: string | null;

  external_id: string | null;

  industry_codes: Array<CompanyMatchResponse.IndustryCode>;

  name: string;

  social_logo: string | null;

  website_icon_url: string | null;

  is_out_of_business?: boolean | null;

  /**
   * Reference number for this company. Always present. Pass it as
   * `registration_candidate_id` to POST /companies or POST
   * /portfolios/{id}/companies to register it.
   */
  registration_candidate_id?: string;

  ticker_symbol?: string | null;
}

export namespace CompanyMatchResponse {
  export interface IndustryCode {
    code: string;

    description: string;
  }
}

/**
 * ### Missing Company Investigation
 *
 * Used to request and track investigations for companies not currently in the
 * database. This is typically used when a search for a company yields no results,
 * allowing users to provide known details for a manual or automated investigation.
 */
export interface CompanyRetrieveMissingCompanyInvestigationResponse {
  company_external_id: string | null;

  /**
   * - `AF` - Afghanistan
   * - `AX` - Aland Islands
   * - `AL` - Albania
   * - `DZ` - Algeria
   * - `AS` - American Samoa
   * - `AD` - Andorra
   * - `AO` - Angola
   * - `AI` - Anguilla
   * - `AQ` - Antarctica
   * - `AG` - Antigua and Barbuda
   * - `AR` - Argentina
   * - `AM` - Armenia
   * - `AW` - Aruba
   * - `AU` - Australia
   * - `AT` - Austria
   * - `AZ` - Azerbaijan
   * - `BS` - Bahamas
   * - `BH` - Bahrain
   * - `BD` - Bangladesh
   * - `BB` - Barbados
   * - `BY` - Belarus
   * - `BE` - Belgium
   * - `BZ` - Belize
   * - `BJ` - Benin
   * - `BM` - Bermuda
   * - `BT` - Bhutan
   * - `BO` - Bolivia
   * - `BQ` - Bonaire
   * - `BA` - Bosnia and Herzegovina
   * - `BW` - Botswana
   * - `BV` - Bouvet Island
   * - `BR` - Brazil
   * - `IO` - British Indian Ocean Territory
   * - `BN` - Brunei Darussalam
   * - `BG` - Bulgaria
   * - `BF` - Burkina Faso
   * - `BI` - Burundi
   * - `CV` - Cabo Verde
   * - `KH` - Cambodia
   * - `CM` - Cameroon
   * - `CA` - Canada
   * - `KY` - Cayman Islands
   * - `CF` - Central African Republic
   * - `TD` - Chad
   * - `CL` - Chile
   * - `CN` - China
   * - `CX` - Christmas Island
   * - `CC` - Cocos Keeling Islands
   * - `CO` - Colombia
   * - `KM` - Comoros
   * - `CG` - Congo
   * - `CD` - Congo Democratic Republic
   * - `CK` - Cook Islands
   * - `CR` - Costa Rica
   * - `CI` - Cote d'Ivoire
   * - `HR` - Croatia
   * - `CU` - Cuba
   * - `CW` - Curacao
   * - `CY` - Cyprus
   * - `CZ` - Czechia
   * - `DK` - Denmark
   * - `DJ` - Djibouti
   * - `DM` - Dominica
   * - `DO` - Dominican Republic
   * - `EC` - Ecuador
   * - `EG` - Egypt
   * - `SV` - El Salvador
   * - `GQ` - Equatorial Guinea
   * - `ER` - Eritrea
   * - `EE` - Estonia
   * - `SZ` - Eswatini
   * - `ET` - Ethiopia
   * - `FK` - Falkland Islands
   * - `FO` - Faroe Islands
   * - `FJ` - Fiji
   * - `FI` - Finland
   * - `FR` - France
   * - `GF` - French Guiana
   * - `PF` - French Polynesia
   * - `TF` - French Southern Territories
   * - `GA` - Gabon
   * - `GM` - Gambia
   * - `GE` - Georgia
   * - `DE` - Germany
   * - `GH` - Ghana
   * - `GI` - Gibraltar
   * - `GR` - Greece
   * - `GL` - Greenland
   * - `GD` - Grenada
   * - `GP` - Guadeloupe
   * - `GU` - Guam
   * - `GT` - Guatemala
   * - `GG` - Guernsey
   * - `GN` - Guinea
   * - `GW` - Guinea-Bissau
   * - `GY` - Guyana
   * - `HT` - Haiti
   * - `HM` - Heard Island and McDonald Islands
   * - `VA` - Holy See
   * - `HN` - Honduras
   * - `HK` - Hong Kong
   * - `HU` - Hungary
   * - `IS` - Iceland
   * - `IN` - India
   * - `ID` - Indonesia
   * - `IR` - Iran (Islamic Republic of)
   * - `IQ` - Iraq
   * - `IE` - Ireland
   * - `IM` - Isle of Man
   * - `IL` - Israel
   * - `IT` - Italy
   * - `JM` - Jamaica
   * - `JP` - Japan
   * - `JE` - Jersey
   * - `JO` - Jordan
   * - `KZ` - Kazakhstan
   * - `KE` - Kenya
   * - `KI` - Kiribati
   * - `KP` - Korea (the Democratic People's Republic of)
   * - `KR` - Korea (the Republic of)
   * - `XK` - Kosovo
   * - `KW` - Kuwait
   * - `KG` - Kyrgyzstan
   * - `LA` - Lao People's Democratic Republic
   * - `LV` - Latvia
   * - `LB` - Lebanon
   * - `LS` - Lesotho
   * - `LR` - Liberia
   * - `LY` - Libya
   * - `LI` - Liechtenstein
   * - `LT` - Lithuania
   * - `LU` - Luxembourg
   * - `MO` - Macao
   * - `MG` - Madagascar
   * - `MW` - Malawi
   * - `MY` - Malaysia
   * - `MV` - Maldives
   * - `ML` - Mali
   * - `MT` - Malta
   * - `MH` - Marshall Islands
   * - `MQ` - Martinique
   * - `MR` - Mauritania
   * - `MU` - Mauritius
   * - `YT` - Mayotte
   * - `MX` - Mexico
   * - `FM` - Micronesia
   * - `MD` - Moldova
   * - `MC` - Monaco
   * - `MN` - Mongolia
   * - `ME` - Montenegro
   * - `MS` - Montserrat
   * - `MA` - Morocco
   * - `MZ` - Mozambique
   * - `MM` - Myanmar
   * - `NA` - Namibia
   * - `NR` - Nauru
   * - `NP` - Nepal
   * - `NL` - Netherlands
   * - `NC` - New Caledonia
   * - `NZ` - New Zealand
   * - `NI` - Nicaragua
   * - `NE` - Niger
   * - `NG` - Nigeria
   * - `NU` - Niue
   * - `NF` - Norfolk Island
   * - `MK` - North Macedonia
   * - `MP` - Northern Mariana Islands
   * - `NO` - Norway
   * - `OM` - Oman
   * - `PK` - Pakistan
   * - `PW` - Palau
   * - `PS` - Palestine, State of
   * - `PA` - Panama
   * - `PG` - Papua New Guinea
   * - `PY` - Paraguay
   * - `PE` - Peru
   * - `PH` - Philippines
   * - `PN` - Pitcairn
   * - `PL` - Poland
   * - `PT` - Portugal
   * - `PR` - Puerto Rico
   * - `QA` - Qatar
   * - `RE` - Réunion
   * - `RO` - Romania
   * - `RU` - Russian Federation
   * - `RW` - Rwanda
   * - `BL` - Saint Barthélemy
   * - `SH` - Saint Helena
   * - `KN` - Saint Kitts and Nevis
   * - `LC` - Saint Lucia
   * - `MF` - Saint Martin
   * - `PM` - Saint Pierre and Miquelon
   * - `VC` - Saint Vincent and the Grenadines
   * - `WS` - Samoa
   * - `SM` - San Marino
   * - `ST` - Sao Tome and Principe
   * - `SA` - Saudi Arabia
   * - `SN` - Senegal
   * - `RS` - Serbia
   * - `SC` - Seychelles
   * - `SL` - Sierra Leone
   * - `SG` - Singapore
   * - `SX` - Sint Maarten
   * - `SK` - Slovakia
   * - `SI` - Slovenia
   * - `SB` - Solomon Islands
   * - `SO` - Somalia
   * - `ZA` - South Africa
   * - `GS` - South Georgia and the South Sandwich Islands
   * - `SS` - South Sudan
   * - `ES` - Spain
   * - `LK` - Sri Lanka
   * - `SD` - Sudan
   * - `SR` - Suriname
   * - `SJ` - Svalbard and Jan Mayen
   * - `SE` - Sweden
   * - `CH` - Switzerland
   * - `SY` - Syrian Arab Republic
   * - `TW` - Taiwan
   * - `TJ` - Tajikistan
   * - `TZ` - Tanzania
   * - `TH` - Thailand
   * - `TL` - Timor-Leste
   * - `TG` - Togo
   * - `TK` - Tokelau
   * - `TO` - Tonga
   * - `TT` - Trinidad and Tobago
   * - `TN` - Tunisia
   * - `TR` - Turkey
   * - `TM` - Turkmenistan
   * - `TC` - Turks and Caicos Islands
   * - `TV` - Tuvalu
   * - `UG` - Uganda
   * - `UA` - Ukraine
   * - `AE` - United Arab Emirates
   * - `GB` - United Kingdom
   * - `UM` - United States Minor Outlying Islands
   * - `US` - United States of America
   * - `UY` - Uruguay
   * - `UZ` - Uzbekistan
   * - `VU` - Vanuatu
   * - `VE` - Venezuela
   * - `VN` - Viet Nam
   * - `VG` - Virgin Islands
   * - `VI` - Virgin Islands
   * - `WF` - Wallis and Futuna
   * - `EH` - Western Sahara
   * - `YE` - Yemen
   * - `ZM` - Zambia
   * - `ZW` - Zimbabwe
   */
  country:
    | 'AF'
    | 'AX'
    | 'AL'
    | 'DZ'
    | 'AS'
    | 'AD'
    | 'AO'
    | 'AI'
    | 'AQ'
    | 'AG'
    | 'AR'
    | 'AM'
    | 'AW'
    | 'AU'
    | 'AT'
    | 'AZ'
    | 'BS'
    | 'BH'
    | 'BD'
    | 'BB'
    | 'BY'
    | 'BE'
    | 'BZ'
    | 'BJ'
    | 'BM'
    | 'BT'
    | 'BO'
    | 'BQ'
    | 'BA'
    | 'BW'
    | 'BV'
    | 'BR'
    | 'IO'
    | 'BN'
    | 'BG'
    | 'BF'
    | 'BI'
    | 'CV'
    | 'KH'
    | 'CM'
    | 'CA'
    | 'KY'
    | 'CF'
    | 'TD'
    | 'CL'
    | 'CN'
    | 'CX'
    | 'CC'
    | 'CO'
    | 'KM'
    | 'CG'
    | 'CD'
    | 'CK'
    | 'CR'
    | 'CI'
    | 'HR'
    | 'CU'
    | 'CW'
    | 'CY'
    | 'CZ'
    | 'DK'
    | 'DJ'
    | 'DM'
    | 'DO'
    | 'EC'
    | 'EG'
    | 'SV'
    | 'GQ'
    | 'ER'
    | 'EE'
    | 'SZ'
    | 'ET'
    | 'FK'
    | 'FO'
    | 'FJ'
    | 'FI'
    | 'FR'
    | 'GF'
    | 'PF'
    | 'TF'
    | 'GA'
    | 'GM'
    | 'GE'
    | 'DE'
    | 'GH'
    | 'GI'
    | 'GR'
    | 'GL'
    | 'GD'
    | 'GP'
    | 'GU'
    | 'GT'
    | 'GG'
    | 'GN'
    | 'GW'
    | 'GY'
    | 'HT'
    | 'HM'
    | 'VA'
    | 'HN'
    | 'HK'
    | 'HU'
    | 'IS'
    | 'IN'
    | 'ID'
    | 'IR'
    | 'IQ'
    | 'IE'
    | 'IM'
    | 'IL'
    | 'IT'
    | 'JM'
    | 'JP'
    | 'JE'
    | 'JO'
    | 'KZ'
    | 'KE'
    | 'KI'
    | 'KP'
    | 'KR'
    | 'XK'
    | 'KW'
    | 'KG'
    | 'LA'
    | 'LV'
    | 'LB'
    | 'LS'
    | 'LR'
    | 'LY'
    | 'LI'
    | 'LT'
    | 'LU'
    | 'MO'
    | 'MG'
    | 'MW'
    | 'MY'
    | 'MV'
    | 'ML'
    | 'MT'
    | 'MH'
    | 'MQ'
    | 'MR'
    | 'MU'
    | 'YT'
    | 'MX'
    | 'FM'
    | 'MD'
    | 'MC'
    | 'MN'
    | 'ME'
    | 'MS'
    | 'MA'
    | 'MZ'
    | 'MM'
    | 'NA'
    | 'NR'
    | 'NP'
    | 'NL'
    | 'NC'
    | 'NZ'
    | 'NI'
    | 'NE'
    | 'NG'
    | 'NU'
    | 'NF'
    | 'MK'
    | 'MP'
    | 'NO'
    | 'OM'
    | 'PK'
    | 'PW'
    | 'PS'
    | 'PA'
    | 'PG'
    | 'PY'
    | 'PE'
    | 'PH'
    | 'PN'
    | 'PL'
    | 'PT'
    | 'PR'
    | 'QA'
    | 'RE'
    | 'RO'
    | 'RU'
    | 'RW'
    | 'BL'
    | 'SH'
    | 'KN'
    | 'LC'
    | 'MF'
    | 'PM'
    | 'VC'
    | 'WS'
    | 'SM'
    | 'ST'
    | 'SA'
    | 'SN'
    | 'RS'
    | 'SC'
    | 'SL'
    | 'SG'
    | 'SX'
    | 'SK'
    | 'SI'
    | 'SB'
    | 'SO'
    | 'ZA'
    | 'GS'
    | 'SS'
    | 'ES'
    | 'LK'
    | 'SD'
    | 'SR'
    | 'SJ'
    | 'SE'
    | 'CH'
    | 'SY'
    | 'TW'
    | 'TJ'
    | 'TZ'
    | 'TH'
    | 'TL'
    | 'TG'
    | 'TK'
    | 'TO'
    | 'TT'
    | 'TN'
    | 'TR'
    | 'TM'
    | 'TC'
    | 'TV'
    | 'UG'
    | 'UA'
    | 'AE'
    | 'GB'
    | 'UM'
    | 'US'
    | 'UY'
    | 'UZ'
    | 'VU'
    | 'VE'
    | 'VN'
    | 'VG'
    | 'VI'
    | 'WF'
    | 'EH'
    | 'YE'
    | 'ZM'
    | 'ZW';

  /**
   * The date and time when this investigation was created.
   */
  created_at: string;

  external_id: string;

  last_status_update: string;

  /**
   * Official name of the company as registered in legal documents.
   */
  legal_name: string;

  status: string;

  address_number?: string | null;

  /**
   * Phone number should include international code prefix, e.g., +31.
   */
  address_phone?: string | null;

  address_place?: string | null;

  address_postal?: string | null;

  address_region?: string | null;

  address_street?: string | null;

  /**
   * Any additional notes or details about the company.
   */
  description?: string | null;

  /**
   * Name of the primary officer or CEO of the company.
   */
  officer_name?: string | null;

  /**
   * Title or position of the named officer in the company.
   */
  officer_title?: string | null;

  /**
   * Alternate name the company might use in its operations, distinct from the legal
   * name.
   */
  trade_name?: string | null;

  /**
   * Provide the official website of the company if available.
   */
  website_url?: string | null;
}

export interface CompanyCreateParams {
  /**
   * ### Portfolio Company Detail (Simplified)
   *
   * A lightweight data structure for company identification (UUID, DUNS, Name,
   * Country).
   */
  company?: Shared.PortfolioCompanyDetailRequest | null;

  country?:
    | 'AF'
    | 'AX'
    | 'AL'
    | 'DZ'
    | 'AS'
    | 'AD'
    | 'AO'
    | 'AI'
    | 'AQ'
    | 'AG'
    | 'AR'
    | 'AM'
    | 'AW'
    | 'AU'
    | 'AT'
    | 'AZ'
    | 'BS'
    | 'BH'
    | 'BD'
    | 'BB'
    | 'BY'
    | 'BE'
    | 'BZ'
    | 'BJ'
    | 'BM'
    | 'BT'
    | 'BO'
    | 'BQ'
    | 'BA'
    | 'BW'
    | 'BV'
    | 'BR'
    | 'IO'
    | 'BN'
    | 'BG'
    | 'BF'
    | 'BI'
    | 'CV'
    | 'KH'
    | 'CM'
    | 'CA'
    | 'KY'
    | 'CF'
    | 'TD'
    | 'CL'
    | 'CN'
    | 'CX'
    | 'CC'
    | 'CO'
    | 'KM'
    | 'CG'
    | 'CD'
    | 'CK'
    | 'CR'
    | 'CI'
    | 'HR'
    | 'CU'
    | 'CW'
    | 'CY'
    | 'CZ'
    | 'DK'
    | 'DJ'
    | 'DM'
    | 'DO'
    | 'EC'
    | 'EG'
    | 'SV'
    | 'GQ'
    | 'ER'
    | 'EE'
    | 'SZ'
    | 'ET'
    | 'FK'
    | 'FO'
    | 'FJ'
    | 'FI'
    | 'FR'
    | 'GF'
    | 'PF'
    | 'TF'
    | 'GA'
    | 'GM'
    | 'GE'
    | 'DE'
    | 'GH'
    | 'GI'
    | 'GR'
    | 'GL'
    | 'GD'
    | 'GP'
    | 'GU'
    | 'GT'
    | 'GG'
    | 'GN'
    | 'GW'
    | 'GY'
    | 'HT'
    | 'HM'
    | 'VA'
    | 'HN'
    | 'HK'
    | 'HU'
    | 'IS'
    | 'IN'
    | 'ID'
    | 'IR'
    | 'IQ'
    | 'IE'
    | 'IM'
    | 'IL'
    | 'IT'
    | 'JM'
    | 'JP'
    | 'JE'
    | 'JO'
    | 'KZ'
    | 'KE'
    | 'KI'
    | 'KP'
    | 'KR'
    | 'XK'
    | 'KW'
    | 'KG'
    | 'LA'
    | 'LV'
    | 'LB'
    | 'LS'
    | 'LR'
    | 'LY'
    | 'LI'
    | 'LT'
    | 'LU'
    | 'MO'
    | 'MG'
    | 'MW'
    | 'MY'
    | 'MV'
    | 'ML'
    | 'MT'
    | 'MH'
    | 'MQ'
    | 'MR'
    | 'MU'
    | 'YT'
    | 'MX'
    | 'FM'
    | 'MD'
    | 'MC'
    | 'MN'
    | 'ME'
    | 'MS'
    | 'MA'
    | 'MZ'
    | 'MM'
    | 'NA'
    | 'NR'
    | 'NP'
    | 'NL'
    | 'NC'
    | 'NZ'
    | 'NI'
    | 'NE'
    | 'NG'
    | 'NU'
    | 'NF'
    | 'MK'
    | 'MP'
    | 'NO'
    | 'OM'
    | 'PK'
    | 'PW'
    | 'PS'
    | 'PA'
    | 'PG'
    | 'PY'
    | 'PE'
    | 'PH'
    | 'PN'
    | 'PL'
    | 'PT'
    | 'PR'
    | 'QA'
    | 'RE'
    | 'RO'
    | 'RU'
    | 'RW'
    | 'BL'
    | 'SH'
    | 'KN'
    | 'LC'
    | 'MF'
    | 'PM'
    | 'VC'
    | 'WS'
    | 'SM'
    | 'ST'
    | 'SA'
    | 'SN'
    | 'RS'
    | 'SC'
    | 'SL'
    | 'SG'
    | 'SX'
    | 'SK'
    | 'SI'
    | 'SB'
    | 'SO'
    | 'ZA'
    | 'GS'
    | 'SS'
    | 'ES'
    | 'LK'
    | 'SD'
    | 'SR'
    | 'SJ'
    | 'SE'
    | 'CH'
    | 'SY'
    | 'TW'
    | 'TJ'
    | 'TZ'
    | 'TH'
    | 'TL'
    | 'TG'
    | 'TK'
    | 'TO'
    | 'TT'
    | 'TN'
    | 'TR'
    | 'TM'
    | 'TC'
    | 'TV'
    | 'UG'
    | 'UA'
    | 'AE'
    | 'GB'
    | 'UM'
    | 'US'
    | 'UY'
    | 'UZ'
    | 'VU'
    | 'VE'
    | 'VN'
    | 'VG'
    | 'VI'
    | 'WF'
    | 'EH'
    | 'YE'
    | 'ZM'
    | 'ZW'
    | ''
    | null;

  /**
   * Customer reference for the client to understand relationship.
   */
  customer_reference?: string | null;

  duns_number?: string | null;

  primary_name?: string | null;

  /**
   * The reference number of the company to register, as returned by a company search
   * or match result.
   */
  registration_candidate_id?: string;

  registration_number?: string | null;

  /**
   * With this option enabled a missing company investigation is submitted
   * automatically when the registration cannot be identified, instead of failing
   * with company not found.
   */
  submit_investigation_when_not_identified?: boolean;
}

export interface CompanyListParams extends NextKeyParams {
  /**
   * ISO 2-letter Country Code (e.g., NL, US)
   */
  country?: Array<string>;

  /**
   * 9-digit Dun And Bradstreet Number (can be multiple)
   */
  duns_number?: Array<string>;

  /**
   * Filter on publicly listed companies (has a `ticker_symbol`)
   */
  is_listed?: boolean;

  /**
   * Companies added at or before this time (inclusive). ISO 8601, UTC when no offset
   * is given, millisecond precision. Cannot be combined with `query`.
   */
  max_created_at?: string;

  /**
   * Companies updated at or before this time (inclusive). ISO 8601, UTC when no
   * offset is given, millisecond precision. Cannot be combined with `query`.
   */
  max_updated_at?: string;

  /**
   * Companies added at or after this time (inclusive). ISO 8601, UTC when no offset
   * is given, millisecond precision. Cannot be combined with `query`.
   */
  min_created_at?: string;

  /**
   * Companies updated at or after this time (inclusive). ISO 8601, UTC when no
   * offset is given, millisecond precision. Cannot be combined with `query`.
   */
  min_updated_at?: string;

  /**
   * Number of results per page. Default 50, max 100. Dun & Bradstreet results (no
   * other filters besides `query`/`country`) are capped at 50 and do not support
   * continuation.
   */
  page_size?: number;

  /**
   * Filter companies belonging to specific Portfolio IDs (UUID)
   */
  portfolio_id?: Array<string>;

  /**
   * Custom search query to text search all companies.
   */
  query?: string;

  /**
   * Local Registration Number (can be multiple)
   */
  registration_number?: Array<string>;

  /**
   * Website URL to search for the company
   */
  website_url?: string;
}

export interface CompanyCreateFeedbackParams {
  company: string;

  /**
   * - `NOT_ENOUGH_NEWS` - Not Enough News
   * - `COMPANY_NAME_OUTDATED` - Company Name Outdated
   * - `INCORRECT_COMPANY_WEBSITE` - Incorrect Company Website
   * - `MISSING_REGISTRATION_NUMBER` - Missing Registration Number
   * - `MISSING_TRADE_NAME` - Missing Trade Name
   * - `INCORRECT_TRADE_NAME` - Incorrect Trade Name
   * - `NOT_ENOUGH_REVIEWS` - Not Enough Reviews
   * - `OUTDATED_CORPORATE_LINKAGE` - Outdated Corporate Linkage
   * - `INCORRECT_CORPORATE_LINKAGE` - Incorrect Corporate Linkage
   * - `OTHER` - Other
   */
  feedback_type:
    | 'NOT_ENOUGH_NEWS'
    | 'COMPANY_NAME_OUTDATED'
    | 'INCORRECT_COMPANY_WEBSITE'
    | 'MISSING_REGISTRATION_NUMBER'
    | 'MISSING_TRADE_NAME'
    | 'INCORRECT_TRADE_NAME'
    | 'NOT_ENOUGH_REVIEWS'
    | 'OUTDATED_CORPORATE_LINKAGE'
    | 'INCORRECT_CORPORATE_LINKAGE'
    | 'OTHER';

  comment?: string | null;

  /**
   * Email address to notify when feedback is resolved.
   */
  notification_email?: string | null;

  trade_name?: string | null;
}

export interface CompanyCreateMissingCompanyInvestigationParams {
  /**
   * - `AF` - Afghanistan
   * - `AX` - Aland Islands
   * - `AL` - Albania
   * - `DZ` - Algeria
   * - `AS` - American Samoa
   * - `AD` - Andorra
   * - `AO` - Angola
   * - `AI` - Anguilla
   * - `AQ` - Antarctica
   * - `AG` - Antigua and Barbuda
   * - `AR` - Argentina
   * - `AM` - Armenia
   * - `AW` - Aruba
   * - `AU` - Australia
   * - `AT` - Austria
   * - `AZ` - Azerbaijan
   * - `BS` - Bahamas
   * - `BH` - Bahrain
   * - `BD` - Bangladesh
   * - `BB` - Barbados
   * - `BY` - Belarus
   * - `BE` - Belgium
   * - `BZ` - Belize
   * - `BJ` - Benin
   * - `BM` - Bermuda
   * - `BT` - Bhutan
   * - `BO` - Bolivia
   * - `BQ` - Bonaire
   * - `BA` - Bosnia and Herzegovina
   * - `BW` - Botswana
   * - `BV` - Bouvet Island
   * - `BR` - Brazil
   * - `IO` - British Indian Ocean Territory
   * - `BN` - Brunei Darussalam
   * - `BG` - Bulgaria
   * - `BF` - Burkina Faso
   * - `BI` - Burundi
   * - `CV` - Cabo Verde
   * - `KH` - Cambodia
   * - `CM` - Cameroon
   * - `CA` - Canada
   * - `KY` - Cayman Islands
   * - `CF` - Central African Republic
   * - `TD` - Chad
   * - `CL` - Chile
   * - `CN` - China
   * - `CX` - Christmas Island
   * - `CC` - Cocos Keeling Islands
   * - `CO` - Colombia
   * - `KM` - Comoros
   * - `CG` - Congo
   * - `CD` - Congo Democratic Republic
   * - `CK` - Cook Islands
   * - `CR` - Costa Rica
   * - `CI` - Cote d'Ivoire
   * - `HR` - Croatia
   * - `CU` - Cuba
   * - `CW` - Curacao
   * - `CY` - Cyprus
   * - `CZ` - Czechia
   * - `DK` - Denmark
   * - `DJ` - Djibouti
   * - `DM` - Dominica
   * - `DO` - Dominican Republic
   * - `EC` - Ecuador
   * - `EG` - Egypt
   * - `SV` - El Salvador
   * - `GQ` - Equatorial Guinea
   * - `ER` - Eritrea
   * - `EE` - Estonia
   * - `SZ` - Eswatini
   * - `ET` - Ethiopia
   * - `FK` - Falkland Islands
   * - `FO` - Faroe Islands
   * - `FJ` - Fiji
   * - `FI` - Finland
   * - `FR` - France
   * - `GF` - French Guiana
   * - `PF` - French Polynesia
   * - `TF` - French Southern Territories
   * - `GA` - Gabon
   * - `GM` - Gambia
   * - `GE` - Georgia
   * - `DE` - Germany
   * - `GH` - Ghana
   * - `GI` - Gibraltar
   * - `GR` - Greece
   * - `GL` - Greenland
   * - `GD` - Grenada
   * - `GP` - Guadeloupe
   * - `GU` - Guam
   * - `GT` - Guatemala
   * - `GG` - Guernsey
   * - `GN` - Guinea
   * - `GW` - Guinea-Bissau
   * - `GY` - Guyana
   * - `HT` - Haiti
   * - `HM` - Heard Island and McDonald Islands
   * - `VA` - Holy See
   * - `HN` - Honduras
   * - `HK` - Hong Kong
   * - `HU` - Hungary
   * - `IS` - Iceland
   * - `IN` - India
   * - `ID` - Indonesia
   * - `IR` - Iran (Islamic Republic of)
   * - `IQ` - Iraq
   * - `IE` - Ireland
   * - `IM` - Isle of Man
   * - `IL` - Israel
   * - `IT` - Italy
   * - `JM` - Jamaica
   * - `JP` - Japan
   * - `JE` - Jersey
   * - `JO` - Jordan
   * - `KZ` - Kazakhstan
   * - `KE` - Kenya
   * - `KI` - Kiribati
   * - `KP` - Korea (the Democratic People's Republic of)
   * - `KR` - Korea (the Republic of)
   * - `XK` - Kosovo
   * - `KW` - Kuwait
   * - `KG` - Kyrgyzstan
   * - `LA` - Lao People's Democratic Republic
   * - `LV` - Latvia
   * - `LB` - Lebanon
   * - `LS` - Lesotho
   * - `LR` - Liberia
   * - `LY` - Libya
   * - `LI` - Liechtenstein
   * - `LT` - Lithuania
   * - `LU` - Luxembourg
   * - `MO` - Macao
   * - `MG` - Madagascar
   * - `MW` - Malawi
   * - `MY` - Malaysia
   * - `MV` - Maldives
   * - `ML` - Mali
   * - `MT` - Malta
   * - `MH` - Marshall Islands
   * - `MQ` - Martinique
   * - `MR` - Mauritania
   * - `MU` - Mauritius
   * - `YT` - Mayotte
   * - `MX` - Mexico
   * - `FM` - Micronesia
   * - `MD` - Moldova
   * - `MC` - Monaco
   * - `MN` - Mongolia
   * - `ME` - Montenegro
   * - `MS` - Montserrat
   * - `MA` - Morocco
   * - `MZ` - Mozambique
   * - `MM` - Myanmar
   * - `NA` - Namibia
   * - `NR` - Nauru
   * - `NP` - Nepal
   * - `NL` - Netherlands
   * - `NC` - New Caledonia
   * - `NZ` - New Zealand
   * - `NI` - Nicaragua
   * - `NE` - Niger
   * - `NG` - Nigeria
   * - `NU` - Niue
   * - `NF` - Norfolk Island
   * - `MK` - North Macedonia
   * - `MP` - Northern Mariana Islands
   * - `NO` - Norway
   * - `OM` - Oman
   * - `PK` - Pakistan
   * - `PW` - Palau
   * - `PS` - Palestine, State of
   * - `PA` - Panama
   * - `PG` - Papua New Guinea
   * - `PY` - Paraguay
   * - `PE` - Peru
   * - `PH` - Philippines
   * - `PN` - Pitcairn
   * - `PL` - Poland
   * - `PT` - Portugal
   * - `PR` - Puerto Rico
   * - `QA` - Qatar
   * - `RE` - Réunion
   * - `RO` - Romania
   * - `RU` - Russian Federation
   * - `RW` - Rwanda
   * - `BL` - Saint Barthélemy
   * - `SH` - Saint Helena
   * - `KN` - Saint Kitts and Nevis
   * - `LC` - Saint Lucia
   * - `MF` - Saint Martin
   * - `PM` - Saint Pierre and Miquelon
   * - `VC` - Saint Vincent and the Grenadines
   * - `WS` - Samoa
   * - `SM` - San Marino
   * - `ST` - Sao Tome and Principe
   * - `SA` - Saudi Arabia
   * - `SN` - Senegal
   * - `RS` - Serbia
   * - `SC` - Seychelles
   * - `SL` - Sierra Leone
   * - `SG` - Singapore
   * - `SX` - Sint Maarten
   * - `SK` - Slovakia
   * - `SI` - Slovenia
   * - `SB` - Solomon Islands
   * - `SO` - Somalia
   * - `ZA` - South Africa
   * - `GS` - South Georgia and the South Sandwich Islands
   * - `SS` - South Sudan
   * - `ES` - Spain
   * - `LK` - Sri Lanka
   * - `SD` - Sudan
   * - `SR` - Suriname
   * - `SJ` - Svalbard and Jan Mayen
   * - `SE` - Sweden
   * - `CH` - Switzerland
   * - `SY` - Syrian Arab Republic
   * - `TW` - Taiwan
   * - `TJ` - Tajikistan
   * - `TZ` - Tanzania
   * - `TH` - Thailand
   * - `TL` - Timor-Leste
   * - `TG` - Togo
   * - `TK` - Tokelau
   * - `TO` - Tonga
   * - `TT` - Trinidad and Tobago
   * - `TN` - Tunisia
   * - `TR` - Turkey
   * - `TM` - Turkmenistan
   * - `TC` - Turks and Caicos Islands
   * - `TV` - Tuvalu
   * - `UG` - Uganda
   * - `UA` - Ukraine
   * - `AE` - United Arab Emirates
   * - `GB` - United Kingdom
   * - `UM` - United States Minor Outlying Islands
   * - `US` - United States of America
   * - `UY` - Uruguay
   * - `UZ` - Uzbekistan
   * - `VU` - Vanuatu
   * - `VE` - Venezuela
   * - `VN` - Viet Nam
   * - `VG` - Virgin Islands
   * - `VI` - Virgin Islands
   * - `WF` - Wallis and Futuna
   * - `EH` - Western Sahara
   * - `YE` - Yemen
   * - `ZM` - Zambia
   * - `ZW` - Zimbabwe
   */
  country:
    | 'AF'
    | 'AX'
    | 'AL'
    | 'DZ'
    | 'AS'
    | 'AD'
    | 'AO'
    | 'AI'
    | 'AQ'
    | 'AG'
    | 'AR'
    | 'AM'
    | 'AW'
    | 'AU'
    | 'AT'
    | 'AZ'
    | 'BS'
    | 'BH'
    | 'BD'
    | 'BB'
    | 'BY'
    | 'BE'
    | 'BZ'
    | 'BJ'
    | 'BM'
    | 'BT'
    | 'BO'
    | 'BQ'
    | 'BA'
    | 'BW'
    | 'BV'
    | 'BR'
    | 'IO'
    | 'BN'
    | 'BG'
    | 'BF'
    | 'BI'
    | 'CV'
    | 'KH'
    | 'CM'
    | 'CA'
    | 'KY'
    | 'CF'
    | 'TD'
    | 'CL'
    | 'CN'
    | 'CX'
    | 'CC'
    | 'CO'
    | 'KM'
    | 'CG'
    | 'CD'
    | 'CK'
    | 'CR'
    | 'CI'
    | 'HR'
    | 'CU'
    | 'CW'
    | 'CY'
    | 'CZ'
    | 'DK'
    | 'DJ'
    | 'DM'
    | 'DO'
    | 'EC'
    | 'EG'
    | 'SV'
    | 'GQ'
    | 'ER'
    | 'EE'
    | 'SZ'
    | 'ET'
    | 'FK'
    | 'FO'
    | 'FJ'
    | 'FI'
    | 'FR'
    | 'GF'
    | 'PF'
    | 'TF'
    | 'GA'
    | 'GM'
    | 'GE'
    | 'DE'
    | 'GH'
    | 'GI'
    | 'GR'
    | 'GL'
    | 'GD'
    | 'GP'
    | 'GU'
    | 'GT'
    | 'GG'
    | 'GN'
    | 'GW'
    | 'GY'
    | 'HT'
    | 'HM'
    | 'VA'
    | 'HN'
    | 'HK'
    | 'HU'
    | 'IS'
    | 'IN'
    | 'ID'
    | 'IR'
    | 'IQ'
    | 'IE'
    | 'IM'
    | 'IL'
    | 'IT'
    | 'JM'
    | 'JP'
    | 'JE'
    | 'JO'
    | 'KZ'
    | 'KE'
    | 'KI'
    | 'KP'
    | 'KR'
    | 'XK'
    | 'KW'
    | 'KG'
    | 'LA'
    | 'LV'
    | 'LB'
    | 'LS'
    | 'LR'
    | 'LY'
    | 'LI'
    | 'LT'
    | 'LU'
    | 'MO'
    | 'MG'
    | 'MW'
    | 'MY'
    | 'MV'
    | 'ML'
    | 'MT'
    | 'MH'
    | 'MQ'
    | 'MR'
    | 'MU'
    | 'YT'
    | 'MX'
    | 'FM'
    | 'MD'
    | 'MC'
    | 'MN'
    | 'ME'
    | 'MS'
    | 'MA'
    | 'MZ'
    | 'MM'
    | 'NA'
    | 'NR'
    | 'NP'
    | 'NL'
    | 'NC'
    | 'NZ'
    | 'NI'
    | 'NE'
    | 'NG'
    | 'NU'
    | 'NF'
    | 'MK'
    | 'MP'
    | 'NO'
    | 'OM'
    | 'PK'
    | 'PW'
    | 'PS'
    | 'PA'
    | 'PG'
    | 'PY'
    | 'PE'
    | 'PH'
    | 'PN'
    | 'PL'
    | 'PT'
    | 'PR'
    | 'QA'
    | 'RE'
    | 'RO'
    | 'RU'
    | 'RW'
    | 'BL'
    | 'SH'
    | 'KN'
    | 'LC'
    | 'MF'
    | 'PM'
    | 'VC'
    | 'WS'
    | 'SM'
    | 'ST'
    | 'SA'
    | 'SN'
    | 'RS'
    | 'SC'
    | 'SL'
    | 'SG'
    | 'SX'
    | 'SK'
    | 'SI'
    | 'SB'
    | 'SO'
    | 'ZA'
    | 'GS'
    | 'SS'
    | 'ES'
    | 'LK'
    | 'SD'
    | 'SR'
    | 'SJ'
    | 'SE'
    | 'CH'
    | 'SY'
    | 'TW'
    | 'TJ'
    | 'TZ'
    | 'TH'
    | 'TL'
    | 'TG'
    | 'TK'
    | 'TO'
    | 'TT'
    | 'TN'
    | 'TR'
    | 'TM'
    | 'TC'
    | 'TV'
    | 'UG'
    | 'UA'
    | 'AE'
    | 'GB'
    | 'UM'
    | 'US'
    | 'UY'
    | 'UZ'
    | 'VU'
    | 'VE'
    | 'VN'
    | 'VG'
    | 'VI'
    | 'WF'
    | 'EH'
    | 'YE'
    | 'ZM'
    | 'ZW';

  /**
   * Official name of the company as registered in legal documents.
   */
  legal_name: string;

  address_number?: string | null;

  /**
   * Phone number should include international code prefix, e.g., +31.
   */
  address_phone?: string | null;

  address_place?: string | null;

  address_postal?: string | null;

  address_region?: string | null;

  address_street?: string | null;

  /**
   * Any additional notes or details about the company.
   */
  description?: string | null;

  /**
   * Name of the primary officer or CEO of the company.
   */
  officer_name?: string | null;

  /**
   * Title or position of the named officer in the company.
   */
  officer_title?: string | null;

  /**
   * Alternate name the company might use in its operations, distinct from the legal
   * name.
   */
  trade_name?: string | null;

  /**
   * Provide the official website of the company if available.
   */
  website_url?: string | null;
}

export interface CompanyListAttributeChangesParams extends NextKeyParams {
  /**
   * Filter updates created at or before this time.
   */
  max_created_at?: string;

  /**
   * Filter updates created at or after this time.
   */
  min_created_at?: string;

  /**
   * Number of results per page. Default 50, max 100.
   */
  page_size?: number;
}

export interface CompanyListMissingCompanyInvestigationsParams extends NextKeyParams {
  /**
   * Number of results per page. Default 50, max 100.
   */
  page_size?: number;
}

export interface CompanyMatchParams {
  /**
   * County.
   */
  address_county?: string;

  /**
   * City / locality.
   */
  address_locality?: string;

  /**
   * Region / state / province.
   */
  address_region?: string;

  /**
   * Minimum Dun & Bradstreet confidence code (1-10).
   */
  confidence_lower_level_threshold_value?: number;

  /**
   * ISO 2-letter Country Code (e.g., NL, US).
   */
  country?: string;

  /**
   * Your own reference linking to a tracked company.
   */
  customer_reference?: string;

  /**
   * 9-digit Dun And Bradstreet Number to match.
   */
  duns_number?: string;

  /**
   * Company email address.
   */
  email?: string;

  /**
   * Company name to match.
   */
  name?: string;

  /**
   * Postal / ZIP code.
   */
  postal_code?: string;

  /**
   * Local Registration Number.
   */
  registration_number?: string;

  /**
   * Type of the registration number.
   */
  registration_number_type?: string;

  /**
   * First line of the street address.
   */
  street_address_line1?: string;

  /**
   * Second line of the street address.
   */
  street_address_line2?: string;

  /**
   * Telephone number.
   */
  telephone_number?: string;

  /**
   * Company website URL.
   */
  url?: string;
}

export declare namespace Companies {
  export {
    type BlankEnum as BlankEnum,
    type IndustryCode as IndustryCode,
    type PortfolioCompanyDetail as PortfolioCompanyDetail,
    type Registration as Registration,
    type RegistrationRequest as RegistrationRequest,
    type CompanyRetrieveResponse as CompanyRetrieveResponse,
    type CompanyListResponse as CompanyListResponse,
    type CompanyCreateFeedbackResponse as CompanyCreateFeedbackResponse,
    type CompanyCreateMissingCompanyInvestigationResponse as CompanyCreateMissingCompanyInvestigationResponse,
    type CompanyListAttributeChangesResponse as CompanyListAttributeChangesResponse,
    type CompanyListMissingCompanyInvestigationsResponse as CompanyListMissingCompanyInvestigationsResponse,
    type CompanyMatchResponse as CompanyMatchResponse,
    type CompanyRetrieveMissingCompanyInvestigationResponse as CompanyRetrieveMissingCompanyInvestigationResponse,
    type CompanyListResponsesNextKey as CompanyListResponsesNextKey,
    type CompanyListAttributeChangesResponsesNextKey as CompanyListAttributeChangesResponsesNextKey,
    type CompanyListMissingCompanyInvestigationsResponsesNextKey as CompanyListMissingCompanyInvestigationsResponsesNextKey,
    type CompanyCreateParams as CompanyCreateParams,
    type CompanyListParams as CompanyListParams,
    type CompanyCreateFeedbackParams as CompanyCreateFeedbackParams,
    type CompanyCreateMissingCompanyInvestigationParams as CompanyCreateMissingCompanyInvestigationParams,
    type CompanyListAttributeChangesParams as CompanyListAttributeChangesParams,
    type CompanyListMissingCompanyInvestigationsParams as CompanyListMissingCompanyInvestigationsParams,
    type CompanyMatchParams as CompanyMatchParams,
  };
}
