function Tags(){this.inited=false;this.tags=[];this.timeout=undefined;this.tryTimes=0;this.maxTryTimes=10}Tags.prototype.init=function(){this.render()};Tags.prototype.getTags=function(){return new Promise((resolve,reject)=>{var parseTags=function(html){if(html.includes('"is_raised_tags"')&&html.includes('"click_queries"')){const result=html.match(/"click_queries":\s*(\[[^\]]*\])/);if(result&&result[1]){try{const tagsArray=JSON.parse(result[1]);return tagsArray.map(tag=>tag.trim())}catch(e){console.error("Error parsing tags JSON:",e);return[]}}}};fetch(window.location.origin+window.location.pathname).then(s=>s.text()).then(s=>{const tags=parseTags(s);resolve(tags)})})};Tags.prototype.render=async function(){let url=window.location.href;let _this=this;let tags=await this.getTags();if(tags.length<1){if(this.tryTimes<this.maxTryTimes){this.tryTimes++;this.timeout=setTimeout(function(){_this.render()},300);return}this.renderNoTags();clearTimeout(_this.timeout);return}if(tags.length>0){this.inited=true;_this.tags=tags;_this.renderPinButton();_this.renderTagsBox();clearTimeout(_this.timeout)}else{this.timeout=setTimeout(function(){_this.render()},1e3)}};Tags.prototype.renderPinButton=function(){let container=$("#listing-page-cart");$(container).css("position","relative");let btn=`
	<button style="float: right; margin-top: -35px; font-size: 12px; position:absolute; right: 0px" class="wt-btn wt-btn--transparent _copy_btn">📋 Copy Tags</button>
`;container.prepend(btn)};Tags.prototype.renderNoTags=function(){let _this=this;let container=$(".listing-info.description-right");this.tags=[];let box=`
		<div style="padding-right: 30px; margin-bottom: 8px; position: relative;">
		<h4 style="margin-bottom:16px;">Tags&nbsp;<span style="color: #595959; font-size: 12px;">(${this.tags.length})</span></h4>
		<div style="padding: 2px; border-radius: 6px; font-weight: 400; font-size: 16px; line-height: 28px;">
			This listing doesn't set any tags.
		</div>
		<div style="font-size: 11px; color: grey; text-align: left;padding-left: 2px; margin-top: 4px;">
			<a href="https://extensionsbox.com" target="_blank" style="color: grey;")"><u>Power by ExtensionsBox</u></a>
		</div>
	</div>
`;container.prepend(box)};Tags.prototype.renderTagsBox=function(){let _this=this;let container=$("#listing-page-cart");const PAGE_SIZE=20;let shownCount=0;container.find("._ets_tags_box_wrapper").remove();let box=$(`
	<div class="_ets_tags_box_wrapper" style="padding-right: 20px; margin-top: 30px; margin-bottom: 8px; position: relative;">
		<button id="_copy_btn" class="_copy_btn wt-btn wt-btn--transparent" style="position: absolute;right: 0px; top: -10px; font-size: 12px;">📋 Copy Tags</button>
		<h4 style="margin-bottom:16px;">Tags&nbsp;<span id="_tags_count" style="color: #595959; font-size: 12px;">(${_this.tags.length})</span></h4>
		<div id="_tags_box" style="padding: 2px; border-radius: 6px; font-weight: 400; font-size: 16px; line-height: 28px;"></div>
		<div id="_load_more_wrap" style="margin-top:8px; text-align:left;">
			<button id="_load_more_tags" class="wt-btn wt-btn--small" style="background: #222; color: #fff; font-size: 12px; padding: 6px 15px !important; margin-bottom: 10px; min-height: auto;">Load more tags</button>
		</div>

		<div style="border: 0px solid rgba(14,14,14,.1803921569);padding: 12px; margin: 10px 4px 14px 0px;box-shadow: 0px 1px 6px 0px rgba(14,14,14,.0901960784);border-radius: 6px">
		🔥 <a href="https://www.etshop.ai/?ref=EXTBOX" target="_blank">Discover Best Selling Products On Etsy. ➔</a>
		</div>
		<div style="border: 0px solid rgba(14,14,14,.1803921569);padding: 12px; margin: 10px 4px 14px 0px;box-shadow: 0px 1px 6px 0px rgba(14,14,14,.0901960784);border-radius: 6px">
		🔥 <a href="https://chromewebstore.google.com/detail/fbbobebaplnpchmkidpicipacnogcjpk?utm_source=Etsy-Tags-Extractor" target="_blank">Extract, download, and analyze Etsy reviews with AI in seconds. ➔</a>
		</div>
		<div style="border: 0px solid rgba(14,14,14,.1803921569);padding: 12px; margin: 10px 4px 14px 0px;box-shadow: 0px 1px 6px 0px rgba(14,14,14,.0901960784);border-radius: 6px">
		🔥 <a href="https://chromewebstore.google.com/detail/gbihcigegealfmeefgplcpejjdcpenbo?utm_source=Etsy-Tags-Extractor" target="_blank">One click download hight-resolution Etsy product images - individually or in bulk! ➔</a>
		</div>
		<div style="font-size: 11px; color: grey; text-align: left;padding-left: 8px; margin-top: 4px;">
			<a href="https://extensionsbox.com?ref=etsy" target="_blank" style="color: grey;")"><u>Powered by ExtensionsBox</u></a>
		</div>
	</div>
`);container.append(box);const $tagsBox=container.find("#_tags_box");const $loadMoreBtn=container.find("#_load_more_tags");const $loadMoreWrap=container.find("#_load_more_wrap");function renderNextBatch(){if(shownCount>=_this.tags.length){$loadMoreWrap.hide();return}const next=_this.tags.slice(shownCount,shownCount+PAGE_SIZE);next.forEach(function(o){const $el=$(`<span class="wt-badge" style="background: #EAEAEA; margin-right: 6px !important; margin-bottom: 6px; display:inline-block;">${o}</span>`);$tagsBox.append($el)});shownCount+=next.length;if(shownCount>=_this.tags.length){$loadMoreWrap.hide()}else{$loadMoreWrap.show()}}renderNextBatch();$loadMoreBtn.off("click").on("click",function(){renderNextBatch()});container.find("._copy_btn").off("click").on("click",function(){let str=_this.tags.join(",");navigator.clipboard.writeText(str);$(this).text("✔️ Copied");let _root=$(this);setTimeout(function(){_root.text("📋 Copy Tags")},3e3)})};$(function(){let o=new Tags;o.init()});