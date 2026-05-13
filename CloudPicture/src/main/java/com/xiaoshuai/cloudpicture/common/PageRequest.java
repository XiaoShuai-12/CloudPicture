package com.xiaoshuai.cloudpicture.common;

import lombok.Data;

@Data
public class PageRequest {
    /**
     * 当前页码
     */
    private long current = 1;
    /**
     * 页面大小
     */
    private long pageSize = 10;
    /**
     * 排序字段
     */
    private String sortField;
    /**
     * 排序顺序（默认升序）
     */
    private String sortOrder = "asc";
}
