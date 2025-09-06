package com.iwe3.hzl.pojo;

public class Dessert {
    private Integer fid;
    private String fname;
    private String fkind;
    private Integer price;
    private String intro;
    private Integer storage;
    private String imgPath;

    public Integer getFid() {
        return fid;
    }

    public void setFid(Integer fid) {
        this.fid = fid;
    }

    public String getFname() {
        return fname;
    }

    public void setFname(String fname) {
        this.fname = fname;
    }

    // 补全其他字段的 getter/setter
    public String getFkind() {
        return fkind;
    }

    public void setFkind(String fkind) {
        this.fkind = fkind;
    }

    public Integer getPrice() {
        return price;
    }

    public void setPrice(Integer price) {
        this.price = price;
    }

    public String getIntro() {
        return intro;
    }

    public void setIntro(String intro) {
        this.intro = intro;
    }

    public Integer getStorage() {
        return storage;
    }

    public void setStorage(Integer storage) {
        this.storage = storage;
    }

    public String getImgPath() {
        return imgPath;
    }

    public void setImgPath(String imgPath) {
        this.imgPath = imgPath;
    }
}