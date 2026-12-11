// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { NextKey, type NextKeyParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Compliance extends APIResource {
  /**
   * ### Create Compliance Check (Asynchronous)
   *
   * Initiate a new compliance screening using one of two methods:
   *
   * 1. **Company-based screening**: Provide a `company_id` to screen the company.
   *    Optionally enable screening of related entities (UBOs and directors) via
   *    `ubo_screening_enabled` and `directors_screening_enabled`. You can optionally
   *    include a list of additional `entities` to be screened alongside the company.
   *
   * 2. **Custom entity screening**: Provide a list of `entities` without a
   *    `company_id` to screen specific individuals or organizations that are not
   *    necessarily affiliated with a company in our database.
   *
   * Once posted, Business Radar processes the request in the background.
   *
   * To check the progress and/or retrieve the final result, you can use the
   * [GET /compliance/{external_id}](/ext/v3/#/ext/ext_v3_compliance_retrieve)
   * endpoint.
   */
  create(
    body: ComplianceCreateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ComplianceCreateResponse> {
    return this._client.post('/ext/v3/compliance', { body, ...options });
  }

  /**
   * ### Compliance Check Status
   *
   * Check the current status, progress, and high-level scores of a specific
   * compliance check.
   */
  retrieve(externalID: string, options?: RequestOptions): APIPromise<ComplianceRetrieveResponse> {
    return this._client.get(path`/ext/v3/compliance/${externalID}`, options);
  }

  /**
   * ### Compliance Checks
   *
   * **GET** — Retrieve a paginated list of compliance checks created via this API
   * key. Supports filtering by status and date ranges, and sorting by key
   * timestamps.
   *
   * **POST** — Initiate a new compliance screening using one of two methods:
   *
   * 1. **Company-based screening**: Provide a `company_id` to screen the company.
   *    Optionally enable screening of related entities (UBOs and directors) via
   *    `ubo_screening_enabled` and `directors_screening_enabled`. You can also
   *    include additional custom `entities` to be screened alongside the company.
   *
   * 2. **Custom entity screening**: Provide a list of `entities` without a
   *    `company_id` to screen specific individuals or organizations that are not
   *    necessarily affiliated with a company in our database.
   */
  list(
    query: ComplianceListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ComplianceListResponsesNextKey, ComplianceListResponse> {
    return this._client.getAPIList('/ext/v3/compliance', NextKey<ComplianceListResponse>, {
      query,
      ...options,
    });
  }

  /**
   * ### List Compliance Results
   *
   * Retrieve all findings for a compliance check. Results can be filtered by entity,
   * type of finding (e.g., Sanction, PEP), and confidence score.
   */
  listResults(
    externalID: string,
    query: ComplianceListResultsParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ComplianceListResultsResponsesNextKey, ComplianceListResultsResponse> {
    return this._client.getAPIList(
      path`/ext/v3/compliance/${externalID}/results`,
      NextKey<ComplianceListResultsResponse>,
      { query, ...options },
    );
  }
}

export type ComplianceListResponsesNextKey = NextKey<ComplianceListResponse>;

export type ComplianceListResultsResponsesNextKey = NextKey<ComplianceListResultsResponse>;

/**
 * - `low` - Low
 * - `medium` - Medium
 * - `high` - High
 */
export type ComplianceCheckScoreEnum = 'low' | 'medium' | 'high';

export interface ComplianceEntityRetrieve {
  adverse_media_monitoring_enabled: boolean;

  aliases: Array<string>;

  /**
   * Custom Serializer for the Director Model.
   */
  director: ComplianceEntityRetrieve.Director | null;

  entity_role: string;

  /**
   * - `individual` - Individual
   * - `company` - Company
   * - `vessel` - Vessel
   */
  entity_type: 'individual' | 'company' | 'vessel';

  external_id: string;

  identifiers: Array<ComplianceEntityRetrieve.Identifier>;

  name: string;

  sanction_monitoring_enabled: boolean;

  ubo: Ubo | null;

  address_locality?: string | null;

  address_region?: string | null;

  country?: string | null;

  date_of_birth?: string | null;

  first_name?: string | null;

  gender?: 'male' | 'female' | '' | null;

  last_name?: string | null;

  middle_name?: string | null;

  place_of_birth?: string | null;

  postal_code?: string | null;

  /**
   * - `on_hold` - On Hold
   * - `queued` - Queued
   * - `in_progress` - In Progress
   * - `completed` - Completed
   * - `skipped` - Skipped
   * - `failed` - Failed
   */
  status?: 'on_hold' | 'queued' | 'in_progress' | 'completed' | 'skipped' | 'failed';

  street_address?: string | null;
}

export namespace ComplianceEntityRetrieve {
  /**
   * Custom Serializer for the Director Model.
   */
  export interface Director {
    created_at: string;

    full_name: string;

    management_responsibilities: Array<Director.ManagementResponsibility>;

    /**
     * Get Source Name.
     */
    source_name: string;

    updated_at: string;

    external_id?: string;

    first_name?: string | null;

    gender?: 'M' | 'F' | '' | null;

    /**
     * Indicate if the director is no longer active for this company.
     */
    inactive_since?: string | null;

    is_most_senior?: boolean;

    last_name?: string | null;

    middle_name?: string | null;

    /**
     * - `BOARD` - Board
     * - `MANAGEMENT` - Management
     * - `OFFICER` - Officer / Signatory
     * - `OTHER` - Other
     */
    role_group?: 'BOARD' | 'MANAGEMENT' | 'OFFICER' | 'OTHER';

    /**
     * Function title within this organization.
     */
    title?: string | null;

    url?: string | null;
  }

  export namespace Director {
    export interface ManagementResponsibility {
      description: string;

      mrcCode: string;
    }
  }

  /**
   * Compliance entity identifier serializer.
   */
  export interface Identifier {
    created_at: string;

    entity: string;

    external_id: string;

    /**
     * - `IMO` - Imo
     * - `MMSI` - Mmsi
     * - `COMPANY_NUMBER` - Company Number
     * - `TAX_ID` - Tax Id
     */
    scheme: 'IMO' | 'MMSI' | 'COMPANY_NUMBER' | 'TAX_ID';

    updated_at: string;

    value: string;
  }
}

export interface Ubo {
  name: string;

  beneficial_ownership_percentage?: number | null;

  birth_date?: string | null;

  degree_of_separation?: number | null;

  direct_ownership_percentage?: number | null;

  implied_beneficial_ownership_percentage?: number | null;

  implied_direct_ownership_percentage?: number | null;

  implied_indirect_ownership_percentage?: number | null;

  indirect_ownership_percentage?: number | null;

  is_beneficiary?: boolean | null;

  is_person_with_significant_control?: boolean | null;
}

/**
 * ### Compliance Check
 *
 * Used for creating a minimal compliance check record.
 */
export interface ComplianceCreateResponse {
  external_id: string;
}

export interface ComplianceRetrieveResponse {
  entities: Array<ComplianceEntityRetrieve>;

  external_id: string;

  progress: number;

  activity_score?: 'low' | 'medium' | 'high' | '' | null;

  adverse_media_score?: 'low' | 'medium' | 'high' | '' | null;

  compliance_score?: 'low' | 'medium' | 'high' | '' | null;

  country_score?: 'low' | 'medium' | 'high' | '' | null;

  /**
   * Custom name for this compliance check.
   */
  name?: string | null;

  pep_score?: 'low' | 'medium' | 'high' | '' | null;

  sanction_score?: 'low' | 'medium' | 'high' | '' | null;

  /**
   * - `pending` - Pending
   * - `queued` - Queued
   * - `in_progress` - In Progress
   * - `searching_directors` - Searching Directors
   * - `completed` - Completed
   * - `failed` - Failed
   */
  status?: 'pending' | 'queued' | 'in_progress' | 'searching_directors' | 'completed' | 'failed';
}

/**
 * ### Compliance Check (List)
 *
 * Lightweight representation used in list responses.
 */
export interface ComplianceListResponse {
  company: ComplianceListResponse.Company | null;

  created_at: string;

  external_id: string;

  activity_score?: 'low' | 'medium' | 'high' | '' | null;

  adverse_media_score?: 'low' | 'medium' | 'high' | '' | null;

  compliance_score?: 'low' | 'medium' | 'high' | '' | null;

  country_score?: 'low' | 'medium' | 'high' | '' | null;

  finished_at?: string | null;

  /**
   * Custom name for this compliance check.
   */
  name?: string | null;

  pep_score?: 'low' | 'medium' | 'high' | '' | null;

  results_changed_at?: string | null;

  /**
   * Number of results across all entities that have been reviewed by a user.
   */
  reviewed_results_count?: number;

  sanction_score?: 'low' | 'medium' | 'high' | '' | null;

  /**
   * - `pending` - Pending
   * - `queued` - Queued
   * - `in_progress` - In Progress
   * - `searching_directors` - Searching Directors
   * - `completed` - Completed
   * - `failed` - Failed
   */
  status?: 'pending' | 'queued' | 'in_progress' | 'searching_directors' | 'completed' | 'failed';

  /**
   * Number of results across all entities that are open and not yet reviewed.
   */
  unreviewed_results_count?: number;
}

export namespace ComplianceListResponse {
  export interface Company {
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

    name: string;

    external_id?: string;
  }
}

/**
 * Compliance entity result.
 */
export interface ComplianceListResultsResponse {
  addresses: Array<ComplianceListResultsResponse.Address>;

  aliases: Array<ComplianceListResultsResponse.Alias> | null;

  automated_false_positive_rating: string | null;

  automated_false_positive_rating_comments: string | null;

  /**
   * Opaque group key from the Compliance API: results sharing the same cluster_id
   * form one best-effort semantic similarity group within the same screened subject.
   * Not an identifier of any other result (not an external_id). Null when ungrouped
   * or not adverse media.
   */
  cluster_id: string | null;

  created_at: string;

  /**
   * Listed name for registry hits, headline for news results.
   */
  display_title: string;

  entity: ComplianceEntityRetrieve;

  external_id: string;

  identifiers: Array<ComplianceListResultsResponse.Identifier> | null;

  /**
   * True for the one representative result per similarity group, plus all ungrouped
   * results. `true` gives a condensed, deduplicated reading view, not a complete
   * screening set — use the unfiltered list for screening.
   */
  is_cluster_head: boolean;

  /**
   * Adverse media keyword this hit was found on (lowercase): the first keyword the
   * compliance API highlighted in the title, else the snippet. Null for
   * non-adverse-media results and for hits without a highlighted keyword (e.g.
   * enforcement and ICIJ sources).
   */
  matched_keyword: string | null;

  name: string;

  pep_roles: Array<string> | null;

  /**
   * - `sanction` - Sanction
   * - `pep` - Politically Exposed Person
   * - `adverse_media` - Adverse media
   * - `enforcement` - Enforcement
   * - `govt_owned` - Government owned
   */
  result_type: 'sanction' | 'pep' | 'adverse_media' | 'enforcement' | 'govt_owned';

  sources: Array<ComplianceListResultsResponse.Source>;

  /**
   * Deprecated, always null: use the typed result fields and sources[].attributes.
   */
  structured: unknown | null;

  tags: Array<ComplianceListResultsResponse.Tag>;

  birth_date?: string | null;

  birth_place?: string | null;

  confidence?: number | null;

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

  entity_type?: 'INDIVIDUAL' | 'COMPANY' | 'VESSEL' | 'AIRCRAFT' | 'OTHER' | '' | null;

  formatted_text?: string | null;

  formatted_text_en?: string | null;

  formatted_title?: string | null;

  formatted_title_en?: string | null;

  image?: string | null;

  language?:
    | 'af'
    | 'ar'
    | 'az'
    | 'bg'
    | 'be'
    | 'bn'
    | 'br'
    | 'bs'
    | 'ca'
    | 'cs'
    | 'cy'
    | 'da'
    | 'de'
    | 'el'
    | 'en'
    | 'eo'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'fi'
    | 'fr'
    | 'fy'
    | 'ga'
    | 'gd'
    | 'gl'
    | 'he'
    | 'hi'
    | 'hr'
    | 'hu'
    | 'hy'
    | 'ia'
    | 'id'
    | 'ig'
    | 'io'
    | 'is'
    | 'it'
    | 'ja'
    | 'ka'
    | 'kk'
    | 'km'
    | 'kn'
    | 'ko'
    | 'ky'
    | 'lb'
    | 'lt'
    | 'lv'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'my'
    | 'ne'
    | 'nl'
    | 'no'
    | 'os'
    | 'pa'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'sl'
    | 'sq'
    | 'sr'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'tg'
    | 'th'
    | 'tk'
    | 'tr'
    | 'tt'
    | 'uk'
    | 'ur'
    | 'uz'
    | 'vi'
    | 'zh'
    | ''
    | null;

  nationality?: string | null;

  /**
   * Name of the PEP this person is related to (family / associate only).
   */
  pep_related_to?: string | null;

  /**
   * How this person relates to the PEP status: self, family or associate.
   *
   * - `SELF` - Self
   * - `FAMILY` - Family member
   * - `ASSOCIATE` - Close associate
   */
  pep_relationship?: 'SELF' | 'FAMILY' | 'ASSOCIATE' | '' | null;

  /**
   * PEP tier of this match (national / regional / local / international).
   *
   * - `TIER_1` - Tier 1 (national)
   * - `TIER_2` - Tier 2 (regional)
   * - `TIER_3` - Tier 3 (local / SOE)
   * - `INTERNATIONAL_ORG` - International organization
   */
  pep_tier?: 'TIER_1' | 'TIER_2' | 'TIER_3' | 'INTERNATIONAL_ORG' | '' | null;

  soe_legal_form?: string | null;

  /**
   * Percentage of government ownership, when reported.
   */
  soe_ownership_percentage?: number | null;

  /**
   * Immediate parent or controlling government entity.
   */
  soe_parent_entity?: string | null;

  /**
   * Nature of this match's government relationship (ownership level or control
   * without ownership).
   *
   * - `WHOLLY_OWNED` - Wholly state-owned
   * - `MAJORITY_OWNED` - Majority state-owned
   * - `MINORITY_OWNED` - Minority state-owned
   * - `STATE_CONTROLLED` - State-controlled
   * - `GOVERNMENT_LINKED` - Government-linked
   */
  soe_relationship_type?:
    | 'WHOLLY_OWNED'
    | 'MAJORITY_OWNED'
    | 'MINORITY_OWNED'
    | 'STATE_CONTROLLED'
    | 'GOVERNMENT_LINKED'
    | ''
    | null;

  source_date?: string | null;

  source_name?: string | null;

  /**
   * - `news` - News
   * - `icij` - ICIJ
   * - `enforcement` - Enforcement
   */
  source_type?: 'news' | 'icij' | 'enforcement';

  text?: string | null;

  text_en?: string | null;

  title?: string | null;

  title_en?: string | null;

  url?: string | null;
}

export namespace ComplianceListResultsResponse {
  /**
   * Compliance entity result address.
   */
  export interface Address {
    city?: string | null;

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

    postal_code?: string | null;

    street?: string | null;
  }

  export interface Alias {
    name: string;

    type: string | null;
  }

  export interface Identifier {
    country: string | null;

    type: string | null;

    value: string;
  }

  /**
   * Compliance entity result source.
   */
  export interface Source {
    /**
     * Provider-specific listing facts.
     */
    attributes?: unknown;

    authority?: string | null;

    delisted_at?: string | null;

    description?: string | null;

    document?: string | null;

    domain?: string | null;

    jurisdiction_country?:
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

    provider_listing_id?: string | null;

    provider_name?: string | null;

    publication_date?: string | null;

    source_url?: string | null;

    status?: 'ACTIVE' | 'INACTIVE' | 'UNKNOWN' | '' | null;

    title?: string | null;

    url?: string | null;
  }

  /**
   * Compliance entity result tag.
   */
  export interface Tag {
    tag: string;
  }
}

export interface ComplianceCreateParams {
  /**
   * Deprecated: monitoring is now derived from screening. This flag (OR'd with
   * sanction_monitoring_enabled) sets the check's monitoring master switch; per-type
   * coverage follows which screenings run.
   */
  adverse_media_monitoring_enabled?: boolean;

  company_id?: string | null;

  /**
   * Providing director role groups enables director screening. Null selects all
   * roles; an empty list selects none. Cannot be combined with
   * directors_screening_enabled=false.
   */
  director_role_groups?: Array<'BOARD' | 'MANAGEMENT' | 'OFFICER' | 'OTHER'> | null;

  /**
   * If directors should be screened.
   */
  directors_screening_enabled?: boolean;

  entities?: Array<ComplianceCreateParams.Entity>;

  /**
   * Custom name for this compliance check.
   */
  name?: string | null;

  /**
   * The threshold for ultimate ownership to enable for screening.
   */
  ownership_screening_threshold?: number | null;

  /**
   * Deprecated: monitoring is now derived from screening. This flag (OR'd with
   * adverse_media_monitoring_enabled) sets the check's monitoring master switch;
   * per-type coverage follows which screenings run.
   */
  sanction_monitoring_enabled?: boolean;

  /**
   * If enabled, UBOs discovered for the company will be screened.
   */
  ubo_screening_enabled?: boolean;
}

export namespace ComplianceCreateParams {
  /**
   * ### Compliance Entity Request
   *
   * Represents an entity (individual or organization) to be included in a compliance
   * screening.
   */
  export interface Entity {
    name: string;

    address_locality?: string | null;

    address_region?: string | null;

    /**
     * Alternative names or aliases for the compliance entity.
     */
    aliases?: Array<string>;

    /**
     * ISO 3166-1 alpha-2 country code.
     *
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
     * Date of birth. Accepts a full or partial date in YYYY, YYYY-MM or YYYY-MM-DD
     * format (e.g. when only the year is known).
     */
    date_of_birth?: string | null;

    /**
     * - `individual` - Individual
     * - `company` - Company
     * - `vessel` - Vessel
     */
    entity_type?: 'individual' | 'company' | 'vessel';

    first_name?: string | null;

    /**
     * Identifiers (e.g. IMO, MMSI) for the compliance entity.
     */
    identifiers?: Array<Entity.Identifier>;

    last_name?: string | null;

    middle_name?: string | null;

    postal_code?: string | null;

    street_address?: string | null;
  }

  export namespace Entity {
    /**
     * Compliance entity identifier serializer.
     */
    export interface Identifier {
      /**
       * - `IMO` - Imo
       * - `MMSI` - Mmsi
       * - `COMPANY_NUMBER` - Company Number
       * - `TAX_ID` - Tax Id
       */
      scheme: 'IMO' | 'MMSI' | 'COMPANY_NUMBER' | 'TAX_ID';

      value: string;
    }
  }
}

export interface ComplianceListParams extends NextKeyParams {
  /**
   * Filter checks that have entities with adverse media monitoring enabled (pending
   * or active).
   */
  adverse_media_monitoring_enabled?: boolean;

  /**
   * Filter by compliance score.
   */
  compliance_score?: 'high' | 'low' | 'medium';

  /**
   * Filter checks created at or after this time.
   */
  created_at__gte?: string;

  /**
   * Filter checks created at or before this time.
   */
  created_at__lte?: string;

  /**
   * Sorting order.
   */
  order?: 'asc' | 'desc';

  /**
   * Number of results per page. Default 50, max 100.
   */
  page_size?: number;

  /**
   * Filter checks with results changed at or after this time.
   */
  results_changed_at__gte?: string;

  /**
   * Filter checks with results changed at or before this time.
   */
  results_changed_at__lte?: string;

  /**
   * Filter checks that have entities with sanction monitoring enabled (pending or
   * active).
   */
  sanction_monitoring_enabled?: boolean;

  /**
   * Sorting field.
   */
  sorting?: 'created_at' | 'finished_at' | 'results_changed_at';

  /**
   * Filter by compliance check status.
   */
  status?: 'completed' | 'failed' | 'in_progress' | 'pending' | 'queued' | 'searching_directors';
}

export interface ComplianceListResultsParams extends NextKeyParams {
  /**
   * Filter by entity external ID
   */
  entity?: string;

  /**
   * Filter out automated false positive rated results. While a check is still
   * running, only AI-validated results are returned, so the result count grows
   * monotonically. Set to `false` to get the raw unfiltered set, including results
   * that have not been validated yet.
   */
  exclude_automated_false_positives?: boolean;

  /**
   * Filter by whether a result is the one representative of its similarity group,
   * plus all ungrouped results. `true` gives a condensed, deduplicated reading view,
   * not a complete screening set — use the unfiltered list for screening.
   */
  is_cluster_head?: boolean;

  /**
   * Filter by minimum confidence score (0.0 - 1.0)
   */
  min_confidence?: number;

  /**
   * Sorting order
   */
  order?: 'asc' | 'desc';

  /**
   * Number of results per page. Default 50, max 100.
   */
  page_size?: number;

  /**
   * Filter by result type
   */
  result_type?: 'adverse_media' | 'enforcement' | 'govt_owned' | 'pep' | 'sanction';

  /**
   * Sorting field
   */
  sorting?: 'confidence' | 'created_at' | 'source_date';

  /**
   * Filter adverse media results by sub-source (news / icij / enforcement)
   */
  source_type?: 'enforcement' | 'icij' | 'news';
}

export declare namespace Compliance {
  export {
    type ComplianceCheckScoreEnum as ComplianceCheckScoreEnum,
    type ComplianceEntityRetrieve as ComplianceEntityRetrieve,
    type Ubo as Ubo,
    type ComplianceCreateResponse as ComplianceCreateResponse,
    type ComplianceRetrieveResponse as ComplianceRetrieveResponse,
    type ComplianceListResponse as ComplianceListResponse,
    type ComplianceListResultsResponse as ComplianceListResultsResponse,
    type ComplianceListResponsesNextKey as ComplianceListResponsesNextKey,
    type ComplianceListResultsResponsesNextKey as ComplianceListResultsResponsesNextKey,
    type ComplianceCreateParams as ComplianceCreateParams,
    type ComplianceListParams as ComplianceListParams,
    type ComplianceListResultsParams as ComplianceListResultsParams,
  };
}
