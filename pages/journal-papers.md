---
layout: page
title: 논문 게시판
title_ko: 논문 게시판
title_en: Published Papers
title_fr: Articles publiés
subtitle_ko: 「피지컬인공지능 연구」 게재 논문 열람 및 다운로드
subtitle_en: Read and download papers published in the Journal of Physical AI Research (JPAI)
subtitle_fr: Consultez et téléchargez les articles publiés dans le Journal of Physical AI Research (JPAI)
description: "한국피지컬인공지능학회 학술지 「피지컬인공지능 연구」(JPAI) 게재 논문 게시판 — 창간호(제1권 제1호) 논문 열람 및 PDF 다운로드."
permalink: /journal/papers/
---

<div class="page-article page-article--has-hero">
<div class="container">

{%- assign jp = site.data.journal_papers -%}

<div class="page-section" id="papers">
  <h2 class="page-section-title">
    <span data-lang="ko">게재 논문</span>
    <span data-lang="en">Published Papers</span><span data-lang="fr">Articles publiés</span>
  </h2>
  <p class="page-section-text">
    <span data-lang="ko">학술지 <strong>「피지컬인공지능 연구」(JPAI)</strong>에 게재된 논문입니다. 제목을 누르면 초록과 인용 정보를 볼 수 있으며, PDF로 내려받을 수 있습니다. 학술지 소개와 규정은 <a href="/journal/">학술지</a> 페이지를 참고하십시오.</span>
    <span data-lang="en">Papers published in <strong><em>Journal of Physical AI Research</em> (JPAI)</strong>. Click a title to see its abstract and citation, and download the PDF. For the journal's scope and regulations, see the <a href="/journal/">Journal</a> page.</span><span data-lang="fr">Articles publiés dans le <strong><em>Journal of Physical AI Research</em> (JPAI)</strong>. Cliquez sur un titre pour voir le résumé et la référence, et téléchargez le PDF. Pour le champ et les règlements de la revue, voir la page <a href="/journal/">Revue</a>.</span>
  </p>

  <div class="jp-toolbar">
    <input type="search" id="jp-search" class="jp-search" aria-label="논문 검색 / Search papers" placeholder="제목·저자·키워드 검색 / Search title, author, keyword" autocomplete="off">
    <span class="jp-count" id="jp-count" aria-live="polite"></span>
  </div>

  {%- for issue in jp.issues %}
  <div class="jp-issue" id="{{ issue.id }}">
    <div class="jp-issue-head">
      <div>
        <h3 class="jp-issue-title">
          <span data-lang="ko">{{ issue.label_ko }}</span>
          <span data-lang="en">{{ issue.label_en }}</span><span data-lang="fr">{{ issue.label_fr | default: issue.label_en }}</span>
        </h3>
        <p class="jp-issue-meta">
          {%- if issue.published %}
          <span data-lang="ko">발행일 {{ issue.date | date: "%Y년 %-m월 %-d일" }} · 논문 {{ issue.papers.size }}편</span>
          <span data-lang="en">Published {{ issue.date | date: "%B %-d, %Y" }} · {{ issue.papers.size }} papers</span><span data-lang="fr">Publié le {{ issue.date | date: "%d/%m/%Y" }} · {{ issue.papers.size }} articles</span>
          {%- else %}
          <span data-lang="ko">발행 준비 중</span>
          <span data-lang="en">In preparation</span><span data-lang="fr">En préparation</span>
          {%- endif %}
        </p>
      </div>
      {%- if issue.published and issue.full_pdf and issue.full_pdf != "" %}
      <a class="btn btn-outline" href="{{ issue.full_pdf }}"{% if issue.full_pdf contains '://' %} target="_blank" rel="noopener"{% else %} download{% endif %}>
        <span data-lang="ko">↓ 전체 호 PDF</span><span data-lang="en">↓ Full issue PDF</span><span data-lang="fr">↓ Numéro complet (PDF)</span>
      </a>
      {%- endif %}
    </div>

    {%- if issue.published and issue.papers.size > 0 %}
    <div class="jp-board" role="list">
      <div class="jp-board-header" aria-hidden="true">
        <span>No.</span>
        <span><span data-lang="ko">분류</span><span data-lang="en">Type</span><span data-lang="fr">Type</span></span>
        <span><span data-lang="ko">제목 / 저자</span><span data-lang="en">Title / Authors</span><span data-lang="fr">Titre / Auteurs</span></span>
        <span><span data-lang="ko">쪽</span><span data-lang="en">Pages</span><span data-lang="fr">Pages</span></span>
        <span>PDF</span>
      </div>
      {%- for p in issue.papers %}
      {%- capture pid %}jpai-{{ issue.volume }}-{{ issue.number }}-{% if p.num < 10 %}0{% endif %}{{ p.num }}{% endcapture %}
      {%- capture is_url %}{% if p.pdf contains '://' %}1{% endif %}{% endcapture %}
      <details class="jp-paper" id="{{ pid }}" role="listitem"
               data-search="{{ p.title_ko }} {{ p.title_en }} {{ p.authors_ko }} {{ p.authors_en }} {{ p.affiliations }} {{ p.keywords_ko | join: ' ' }} {{ p.keywords_en | join: ' ' }} {{ p.type }}">
        <summary class="jp-row">
          <span class="jp-no">{{ p.num }}</span>
          <span class="jp-type">
            {%- if p.type == "종설논문" -%}
            <span data-lang="ko">종설</span><span data-lang="en">Review</span><span data-lang="fr">Synthèse</span>
            {%- else -%}
            <span data-lang="ko">연구</span><span data-lang="en">Research</span><span data-lang="fr">Recherche</span>
            {%- endif -%}
          </span>
          <span class="jp-main">
            <span class="jp-title">
              <span data-lang="ko">{{ p.title_ko | default: p.title_en }}</span>
              <span data-lang="en">{{ p.title_en | default: p.title_ko }}</span>
            </span>
            <span class="jp-authors">
              <span data-lang="ko">{{ p.authors_ko | default: p.authors_en }}</span>
              <span data-lang="en">{{ p.authors_en | default: p.authors_ko }}</span>
            </span>
          </span>
          <span class="jp-pages">{{ p.pages }}</span>
          <span class="jp-pdf">
            {%- if p.pdf and p.pdf != "" -%}
            <a href="{{ p.pdf }}" class="jp-pdf-link"{% if is_url == "1" %} target="_blank" rel="noopener"{% else %} download{% endif %} aria-label="PDF {{ p.title_ko | default: p.title_en | escape }}">PDF</a>
            {%- endif -%}
          </span>
        </summary>
        <div class="jp-detail">
          {%- if p.title_ko and p.title_en %}
          <p class="jp-alt-title">
            <span data-lang="ko">{{ p.title_en }}</span>
            <span data-lang="en">{{ p.title_ko }}</span>
          </p>
          {%- endif %}
          {%- if p.affiliations and p.affiliations != "" %}
          <p class="jp-aff">{{ p.affiliations }}</p>
          {%- endif %}

          {%- if p.abstract_ko or p.abstract_en %}
          <h4 class="jp-h"><span data-lang="ko">초록</span><span data-lang="en">Abstract</span><span data-lang="fr">Résumé</span></h4>
          <p class="jp-abstract">
            <span data-lang="ko">{{ p.abstract_ko | default: p.abstract_en }}</span>
            <span data-lang="en">{{ p.abstract_en | default: p.abstract_ko }}</span>
          </p>
          {%- endif %}

          {%- if p.keywords_ko or p.keywords_en %}
          <h4 class="jp-h"><span data-lang="ko">주제어</span><span data-lang="en">Keywords</span><span data-lang="fr">Mots-clés</span></h4>
          <ul class="jp-keywords">
            {%- for k in p.keywords_ko %}<li data-lang="ko">{{ k }}</li>{% endfor -%}
            {%- for k in p.keywords_en %}<li data-lang="en">{{ k }}</li>{% endfor -%}
          </ul>
          {%- endif %}

          <h4 class="jp-h"><span data-lang="ko">인용</span><span data-lang="en">Citation</span><span data-lang="fr">Citation</span></h4>
          <p class="jp-cite">
            <span data-lang="ko">{{ p.authors_ko | default: p.authors_en }} ({{ issue.date | date: "%Y" }}). {{ p.title_ko | default: p.title_en }}. 피지컬인공지능 연구, {{ issue.volume }}({{ issue.number }}), {{ p.pages }}.{% if p.doi and p.doi != "" %} https://doi.org/{{ p.doi }}{% endif %}</span>
            <span data-lang="en">{{ p.authors_en | default: p.authors_ko }} ({{ issue.date | date: "%Y" }}). {{ p.title_en | default: p.title_ko }}. <em>Journal of Physical AI Research</em>, {{ issue.volume }}({{ issue.number }}), {{ p.pages }}.{% if p.doi and p.doi != "" %} https://doi.org/{{ p.doi }}{% endif %}</span>
          </p>

          <div class="jp-actions">
            {%- if p.pdf and p.pdf != "" %}
            <a class="btn btn-primary" href="{{ p.pdf }}"{% if is_url == "1" %} target="_blank" rel="noopener"{% else %} download{% endif %}>
              <span data-lang="ko">↓ PDF 다운로드</span><span data-lang="en">↓ Download PDF</span><span data-lang="fr">↓ Télécharger le PDF</span>
            </a>
            {%- endif %}
            <a class="btn btn-outline jp-permalink" href="#{{ pid }}">
              <span data-lang="ko">🔗 이 논문 링크</span><span data-lang="en">🔗 Link to this paper</span><span data-lang="fr">🔗 Lien vers cet article</span>
            </a>
          </div>
        </div>
      </details>
      {%- endfor %}
      <p class="jp-empty-search" hidden>
        <span data-lang="ko">검색 결과가 없습니다.</span><span data-lang="en">No matching papers.</span><span data-lang="fr">Aucun article ne correspond.</span>
      </p>
    </div>
    {%- else %}
    <div class="jp-placeholder">
      <span class="jp-placeholder-icon" aria-hidden="true">📚</span>
      <p>
        <span data-lang="ko">창간호 논문은 심사와 편집을 마친 뒤 이 게시판에 게시되며, 누구나 PDF로 내려받을 수 있습니다. 창간호 원고는 현재 <a href="/submit/inaugural/">창간호 논문 모집</a> 페이지에서 접수하고 있습니다.</span>
        <span data-lang="en">Inaugural-issue papers will be posted here, free to download as PDF, once review and editing are complete. Manuscripts are being accepted now on the <a href="/submit/inaugural/">Inaugural Issue CFP</a> page.</span><span data-lang="fr">Les articles du premier numéro seront publiés ici, en téléchargement libre au format PDF, une fois l'évaluation et l'édition terminées. Les manuscrits sont acceptés dès maintenant sur la page <a href="/submit/inaugural/">Appel — premier numéro</a>.</span>
      </p>
    </div>
    {%- endif %}
  </div>
  {%- endfor %}
</div>

</div><!-- .container -->
</div><!-- .page-article -->

<script src="{{ '/assets/js/journal-papers.js' | relative_url }}" defer></script>
